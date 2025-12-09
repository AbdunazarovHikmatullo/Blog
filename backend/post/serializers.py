from rest_framework import serializers
from .models import Post, Category, Tag
from django.contrib.auth.models import User


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model"""
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name']


class CategorySerializer(serializers.ModelSerializer):
    """Serializer for Category model"""
    post_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'post_count', 'created_at']

    def get_post_count(self, obj):
        return obj.posts.filter(status='published').count()


class TagSerializer(serializers.ModelSerializer):
    """Serializer for Tag model"""
    post_count = serializers.SerializerMethodField()

    class Meta:
        model = Tag
        fields = ['id', 'name', 'slug', 'post_count', 'created_at']

    def get_post_count(self, obj):
        return obj.posts.filter(status='published').count()


class PostListSerializer(serializers.ModelSerializer):
    """Serializer for listing posts (without full content)"""
    author = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    read_time = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = [
            'id', 'title', 'slug', 'excerpt', 'image', 'author', 
            'category', 'tags', 'published_at', 'read_time'
        ]

    def get_read_time(self, obj):
        """Calculate approximate read time based on content length"""
        words = len(obj.content.split())
        minutes = max(1, words // 200)  # Average reading speed: 200 words/min
        return f"{minutes} min read"


class PostDetailSerializer(serializers.ModelSerializer):
    """Serializer for detailed post view (with full content)"""
    author = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    read_time = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = [
            'id', 'title', 'slug', 'excerpt', 'content', 'image', 
            'author', 'category', 'tags', 'created_at', 'updated_at', 
            'published_at', 'read_time'
        ]

    def get_read_time(self, obj):
        """Calculate approximate read time based on content length"""
        words = len(obj.content.split())
        minutes = max(1, words // 200)
        return f"{minutes} min read"
