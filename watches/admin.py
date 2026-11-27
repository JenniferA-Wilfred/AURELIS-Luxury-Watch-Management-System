from django.contrib import admin
from .models import Watch
from .models import UserProfile

admin.site.register(Watch)
admin.site.register(UserProfile)