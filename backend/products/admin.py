from django.contrib import admin

# Register your models here.

from .models import Category, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "slug")
    search_fields = ("name",)
    prepopulated_fields = {
        "slug": ("name",)
    }


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "category", "price",'stock', "metal_type", "gemstone", "created_at")
    list_display_links = ("id", "name")
    list_filter = ("category", "metal_type", "gemstone")
    search_fields = ("name", "description", "metal_type", "gemstone")