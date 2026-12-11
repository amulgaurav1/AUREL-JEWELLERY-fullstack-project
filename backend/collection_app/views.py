from django.shortcuts import get_object_or_404
from rest_framework import viewsets, filters
from .models import Collection
from .serializers import CollectionListSerializer, CollectionDetailSerializer
from .permissions import IsAdminOrReadOnly


class CollectionViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'slug', 'description']

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.is_staff:
            return Collection.objects.all()          # admin ko inactive bhi dikhe
        return Collection.objects.filter(is_active=True)

    def get_serializer_class(self):
        if self.action == 'list':
            return CollectionListSerializer
        return CollectionDetailSerializer

    def get_object(self):
        lookup = self.kwargs['pk']
        qs = self.filter_queryset(self.get_queryset())
        obj = qs.filter(slug=lookup).first()          # pehle slug (customer site)
        if obj is None and str(lookup).isdigit():
            obj = qs.filter(pk=int(lookup)).first()   # phir id (admin panel)
        if obj is None:
            obj = get_object_or_404(qs, slug=lookup)  # 404 de do
        self.check_object_permissions(self.request, obj)
        return obj