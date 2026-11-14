import razorpay
import hmac
import hashlib
from django.conf import settings
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from orders.models import Order
from .models import Payment

client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))


class CreateRazorpayOrderAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        order_id = request.data.get('order_id')
        order = get_object_or_404(Order, id=order_id, user=request.user)

        if order.status != Order.Status.PENDING:
            return Response(
                {"error": "This order has already been paid or is not payable."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Razorpay expects amount in paise (smallest INR unit)
        amount_in_paise = int(order.total_amount * 100)

        razorpay_order = client.order.create({
            'amount': amount_in_paise,
            'currency': 'INR',
            'notes': {'order_id': str(order.id), 'user_id': str(request.user.id)},
        })

        payment, created = Payment.objects.update_or_create(
            order=order,
            defaults={
                'razorpay_order_id': razorpay_order['id'],
                'amount': order.total_amount,
                'status': Payment.Status.PENDING,
            }
        )

        return Response({
            'razorpay_order_id': razorpay_order['id'],
            'amount': amount_in_paise,
            'currency': 'INR',
            'key_id': settings.RAZORPAY_KEY_ID,
            'payment_id': payment.id,
        })


class VerifyPaymentAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        razorpay_order_id = request.data.get('razorpay_order_id')
        razorpay_payment_id = request.data.get('razorpay_payment_id')
        razorpay_signature = request.data.get('razorpay_signature')

        if not all([razorpay_order_id, razorpay_payment_id, razorpay_signature]):
            return Response({"error": "Missing payment verification data."}, status=status.HTTP_400_BAD_REQUEST)

        payment = get_object_or_404(Payment, razorpay_order_id=razorpay_order_id, order__user=request.user)

        # Verify the signature — this proves the payment genuinely came from Razorpay
        try:
            client.utility.verify_payment_signature({
                'razorpay_order_id': razorpay_order_id,
                'razorpay_payment_id': razorpay_payment_id,
                'razorpay_signature': razorpay_signature,
            })
        except razorpay.errors.SignatureVerificationError:
            payment.status = Payment.Status.FAILED
            payment.save()
            return Response({"error": "Payment verification failed."}, status=status.HTTP_400_BAD_REQUEST)

        # Signature valid — mark as paid
        payment.razorpay_payment_id = razorpay_payment_id
        payment.status = Payment.Status.SUCCEEDED
        payment.save()

        payment.order.status = Order.Status.PAID
        payment.order.save()

        return Response({"status": "success", "order_status": payment.order.status})