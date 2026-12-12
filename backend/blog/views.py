from rest_framework import viewsets, permissions
from .models import BlogPost, BlogComment
from .serializers import BlogPostSerializer, BlogCommentSerializer
from .permissions import IsAdminOrReadOnly
from rest_framework import filters
from django_filters.rest_framework import DjangoFilterBackend

class BlogPostViewSet(viewsets.ModelViewSet):
    serializer_class = BlogPostSerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['is_published']
    search_fields = ['title', 'content']

    def get_queryset(self):
        # Staff and admins can preview drafts; regular users only see published posts
        if self.request.user.is_staff:
            return BlogPost.objects.all().prefetch_related('comments')
        return BlogPost.objects.filter(is_published=True).prefetch_related('comments')

    def perform_create(self, serializer):
        # Assigns the logged-in user and saves author string
        author_name = self.request.user.get_full_name() or self.request.user.username
        serializer.save(user=self.request.user, author=author_name)


class BlogCommentViewSet(viewsets.ModelViewSet):
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['is_approved', 'post']
    search_fields = ['name', 'email', 'comment']

    def get_permissions(self):
        # public can read and post comments, only staff can edit or delete
        if self.action in ('list', 'retrieve', 'create'):
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

    def get_serializer_class(self):
        if self.request.user.is_staff:
            return BlogCommentAdminSerializer
        return BlogCommentSerializer

    def get_queryset(self):
        if self.request.user.is_staff:
            queryset = BlogComment.objects.all()        # staff see pending ones too
        else:
            queryset = BlogComment.objects.filter(is_approved=True)
        post_id = self.request.query_params.get('post')
        if post_id:
            queryset = queryset.filter(post_id=post_id)
        return queryset

    def perform_create(self, serializer):
        if self.request.user.is_authenticated:
            serializer.save(
                user=self.request.user,
                name=self.request.user.get_full_name() or self.request.user.email,
                email=self.request.user.email,
            )
        else:
            serializer.save()
    serializer_class = BlogCommentSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['is_approved', 'post']
    search_fields = ['name', 'email', 'comment']

    def get_queryset(self):
        # Allow filtering comments by blog post ID (?post=<id>)
        queryset = BlogComment.objects.filter(is_approved=True)
        post_id = self.request.query_params.get('post')
        if post_id:
            queryset = queryset.filter(post_id=post_id)
        return queryset

    def perform_create(self, serializer):
        # If user is authenticated, associate user and prefill credentials
        if self.request.user.is_authenticated:
            serializer.save(
                user=self.request.user,
                name=self.request.user.get_full_name() or self.request.user.username,
                email=self.request.user.email,
            )
        else:
            serializer.save()