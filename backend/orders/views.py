from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.db import transaction
from django.shortcuts import get_object_or_404
from .models import Order, OrderItem
from .serializers import OrderSerializer, CheckoutSerializer
from products.models import Product
from accounts.models import Address


class CheckoutAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        address_id = serializer.validated_data['address_id']
        items_data = serializer.validated_data['items']

        # Confirm the address belongs to this user
        address = get_object_or_404(Address, id=address_id, user=request.user)

        if not items_data:
            return Response({"error": "Cart is empty."}, status=status.HTTP_400_BAD_REQUEST)

        # Validate stock BEFORE creating anything
        products_map = {}
        for item in items_data:
            product = get_object_or_404(Product, id=item['product_id'])
            if product.stock < item['quantity']:
                return Response(
                    {"error": f"Insufficient stock for '{product.name}'. Available: {product.stock}"},
                    status=status.HTTP_400_BAD_REQUEST
                )
            products_map[item['product_id']] = product

        # Everything valid — create order atomically
        with transaction.atomic():
            total = sum(
                products_map[item['product_id']].price * item['quantity']
                for item in items_data
            )

            order = Order.objects.create(
                user=request.user,
                address=address,
                total_amount=total,
                status=Order.Status.PENDING
            )

            for item in items_data:
                product = products_map[item['product_id']]
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    product_name=product.name,
                    price=product.price,
                    quantity=item['quantity']
                )
                product.stock -= item['quantity']
                product.save()

        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class OrderListAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        orders = Order.objects.select_related('user', 'address').prefetch_related('items')
        if not request.user.is_staff:
            orders = orders.filter(user=request.user)
        status_filter = request.query_params.get('status')
        if status_filter:
            orders = orders.filter(status=status_filter)
        return Response(OrderSerializer(orders, many=True).data)


class OrderDetailAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk):
        orders = Order.objects.all()
        if not request.user.is_staff:
            orders = orders.filter(user=request.user)
        order = get_object_or_404(orders, pk=pk)
        return Response(OrderSerializer(order).data)

class AdminOrderStatusUpdateAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, pk):
        if not request.user.is_staff:
            return Response({"error": "Not authorized"}, status=status.HTTP_403_FORBIDDEN)

        order = get_object_or_404(Order, pk=pk)
        new_status = request.data.get('status')
        valid_statuses = [choice[0] for choice in Order.Status.choices]

        if new_status not in valid_statuses:
            return Response({"error": f"Invalid status. Must be one of {valid_statuses}"}, status=status.HTTP_400_BAD_REQUEST)

        order.status = new_status
        order.save()
        return Response(OrderSerializer(order).data)