from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register('products', views.ProductViewSet, basename='product')


urlpatterns = [
    path('', include(router.urls)),
    path('categories', views.categories, name='category_list'),
    path('categories/add', views.create_category, name='add_category'),
    path('categories/<int:pk>/update',
         views.update_category, name='update_category'),
    path('categories/<int:pk>/delete',
         views.delete_category, name='delete_cataegory')
]
# pk = primary key
