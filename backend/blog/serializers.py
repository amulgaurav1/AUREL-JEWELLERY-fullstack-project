from rest_framework import serializers
from .models import BlogPost, BlogComment


class BlogCommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogComment
        fields = ['id', 'post', 'user', 'name', 'email', 'comment', 'is_approved', 'created_at']
        read_only_fields = ['id', 'user', 'is_approved', 'created_at']


class BlogCommentAdminSerializer(BlogCommentSerializer):
    class Meta(BlogCommentSerializer.Meta):
        read_only_fields = ['id', 'user', 'created_at']   # staff can change is_approved

class BlogPostSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()
    comments = serializers.SerializerMethodField()
    comments_count = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            'id',
            'title',
            'slug',
            'content',
            'cover_image',
            'author_name',
            'is_published',
            'created_at',
            'updated_at',
            'comments_count',
            'comments',
        ]
        read_only_fields = ['id', 'author_name', 'comments_count', 'comments', 'created_at', 'updated_at']

    def get_author_name(self, obj):
        # Checks the author CharField first, falls back to the user object, then default brand name
        if getattr(obj, 'author', None):
            return obj.author
        if obj.user:
            return obj.user.get_full_name() or obj.user.username
        return 'Aurelle Jewelry'

    def get_comments(self, obj):
        # Returns only approved comments in chronological order
        approved_comments = obj.comments.filter(is_approved=True).order_by('-created_at')
        return BlogCommentSerializer(approved_comments, many=True).data

    def get_comments_count(self, obj):
        return obj.comments.filter(is_approved=True).count()