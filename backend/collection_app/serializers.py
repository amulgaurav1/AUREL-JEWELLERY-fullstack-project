from rest_framework import serializers
from .models import Collection
from products.serializers import ProductSerializer


class CollectionListSerializer(serializers.ModelSerializer):
    product_count = serializers.SerializerMethodField()

    class Meta:
        model = Collection
        fields = [
            'id', 'name', 'slug', 'description',
            'banner_image', 'is_active', 'product_count'
        ]

    def get_product_count(self, obj):
        return obj.products.count()


class CollectionDetailSerializer(serializers.ModelSerializer):
    products = ProductSerializer(many=True, read_only=True)

    class Meta:
        model = Collection
        fields = [
            'id', 'name', 'slug', 'description',
            'banner_image', 'is_active', 'products'
        ]