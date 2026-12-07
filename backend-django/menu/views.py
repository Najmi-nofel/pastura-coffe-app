from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework import status, viewsets
from django_filters.rest_framework import DjangoFilterBackend
from .models import Categories, Products
from .serializers import CategorySerializer, ProductSerializer

# Create your views here.


# category list
@api_view(['GET'])
def categories(request):
    category = Categories.objects.all().order_by('id')
    serializer = CategorySerializer(category, many=True)
    return Response(serializer.data)


# add /create category
@api_view(['POST'])
def create_category(request):
    serialize = CategorySerializer(data=request.data)
    if serialize.is_valid():
        serialize.save()
        return Response(serialize.data, status=status.HTTP_201_CREATED)
    return Response(serialize.errors, status=status.HTTP_400_BAD_REQUEST)


# edit / update category
@api_view(['PUT', 'PATCH'])
def update_category(request, pk):
    try:
        selected_category = Categories.objects.get(pk=pk)
    except Categories.DoesNotExist:
        return Response({"error": "Item tidak ditemukan."}, status=status.HTTP_404_NOT_FOUND)

    serializer = CategorySerializer(
        selected_category, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_200_OK)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# delete category
@api_view(['DELETE'])
def delete_category(request, pk):
    selected_category = get_object_or_404(Categories, pk=pk)

    selected_category.delete()
    return Response({"message": "Item telah berhasil dihapus."}, status=status.HTTP_200_OK)


# CRUD product
class ProductViewSet(viewsets.ModelViewSet):
    queryset = Products.objects.all().order_by('id')
    serializer_class = ProductSerializer

    # sub_rows
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['category']

    # sub_rows manual
    # def get_queryset(self):
    #     new_queryset = Products.objects.all()
    #     category_id = self.request.query_params.get('category')
    #     if category_id is not None:
    #         new_queryset = self.queryset.filter(category_id=category_id)
    #     return new_queryset
