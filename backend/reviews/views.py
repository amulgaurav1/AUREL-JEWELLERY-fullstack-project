from rest_framework import viewsets
from rest_framework.exceptions import ValidationError
from .models import Review
from .serializers import ReviewSerializer
from .permissions import IsOwnerOrAdminOrReadOnly


class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer
    permission_classes = [IsOwnerOrAdminOrReadOnly]

    def get_queryset(self):
        queryset = Review.objects.all()
        product_id = self.request.query_params.get('product')
        if product_id:
            queryset = queryset.filter(product_id=product_id)
        return queryset

    def perform_create(self, serializer):
        product = serializer.validated_data.get('product')
        if Review.objects.filter(user=self.request.user, product=product).exists():
            raise ValidationError("You have already reviewed this product.")
        serializer.save(user=self.request.user)