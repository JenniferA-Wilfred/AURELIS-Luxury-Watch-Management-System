from django.db import models
from django.contrib.auth.models import User
from django.core.validators import FileExtensionValidator

class Watch(models.Model):
    name = models.CharField(max_length=100)
    model = models.CharField(max_length=100)
    watch_type = models.CharField(max_length=100)
    price = models.IntegerField()
    serial_number = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    profile_image = models.ImageField(
        upload_to='profile_images/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['jpg', 'jpeg', 'png'])]
    )

    def __str__(self):
        return self.user.username
