from rest_framework import viewsets
from .models import Collection
from .serializers import CollectionListSerializer, CollectionDetailSerializer
from .permissions import IsAdminOrReadOnly
from rest_framework import filters

class CollectionViewSet(viewsets.ModelViewSet):
    queryset = Collection.objects.filter(is_active=True)
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'slug', 'description']

    def get_serializer_class(self):
        if self.action == 'list':
            return CollectionListSerializer
        return CollectionDetailSerializer
    

    