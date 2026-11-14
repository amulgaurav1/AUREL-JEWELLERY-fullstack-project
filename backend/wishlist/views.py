from rest_framework import viewsets, permissions
from rest_framework.response import Response
from rest_framework.exceptions import ValidationError
from .models import WishlistItem
from .serializers import WishlistItemSerializer


class WishlistViewSet(viewsets.ModelViewSet):
    serializer_class = WishlistItemSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return WishlistItem.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Prevent duplicate wishlist entries with a clear error message
        product = serializer.validated_data.get('product')
        if WishlistItem.objects.filter(user=self.request.user, product=product).exists():
            raise ValidationError("This product is already in your wishlist.")
        serializer.save(user=self.request.user)