from rest_framework import serializers
from .models import Categories, Products


class ProductSerializer(serializers.ModelSerializer):
    display_image = serializers.ReadOnlyField()

    class Meta:
        model = Products
        fields = '__all__'


class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Categories
        fields = ['id', 'name', 'slug', 'is_active']
