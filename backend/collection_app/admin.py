from django.contrib import admin
from .models import Collection


@admin.register(Collection)
class CollectionAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'is_active', 'created_at')
    list_filter = ( 'is_active',)
    prepopulated_fields = {'slug': ('name',)}
    filter_horizontal = ('products',)