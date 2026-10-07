from django.db import models
from django.utils.text import slugify

# Create your models here.


class Categories(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=100, unique=True, blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class Products(models.Model):
    category = models.ForeignKey(
        Categories, on_delete=models.CASCADE, related_name='products')
    name = models.CharField(max_length=150)
    description = models.TextField(blank=True, null=True)  # optional
    price = models.DecimalField(
        decimal_places=2, max_digits=10)  # decimal(10,2)
    image = models.ImageField(upload_to="products/",
                              blank=True, null=True)  # optional
    image_url = models.URLField(
        max_length=500, blank=True, null=True)  # optional
    is_available = models.BooleanField(default=True)

    @property
    def display_image(self):
        if self.image:
            return self.image.url
        return self.image_url

    def __str__(self):
        return self.name
