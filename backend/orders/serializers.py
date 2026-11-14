from rest_framework import serializers
from .models import Order, OrderItem
from accounts.serializers import AddressSerializer


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_name', 'price', 'quantity', 'subtotal']
        read_only_fields = ['id', 'product_name', 'price', 'subtotal']


class OrderPaymentSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    razorpay_order_id = serializers.CharField()
    razorpay_payment_id = serializers.CharField(allow_null=True)
    amount = serializers.DecimalField(max_digits=10, decimal_places=2)
    status = serializers.CharField()


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    address = AddressSerializer(read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    payment = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = ['id', 'user_email', 'address', 'status', 'total_amount', 'items', 'payment', 'created_at']
        read_only_fields = ['id', 'status', 'total_amount', 'items', 'created_at']

    def get_payment(self, obj):
        if hasattr(obj, 'payment'):
            return OrderPaymentSerializer(obj.payment).data
        return None


class CheckoutItemSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)


class CheckoutSerializer(serializers.Serializer):
    address_id = serializers.IntegerField()
    items = CheckoutItemSerializer(many=True)