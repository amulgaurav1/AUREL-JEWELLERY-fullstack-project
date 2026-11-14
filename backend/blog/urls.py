from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import BlogPostViewSet, BlogCommentViewSet

router = DefaultRouter()
router.register('blog', BlogPostViewSet, basename='blog')
router.register('comments', BlogCommentViewSet, basename='blog-comment')

urlpatterns = [
    path('', include(router.urls)),
]