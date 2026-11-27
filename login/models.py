from django.db import models

class Watch(models.Model):
    name = models.CharField(max_length=100)
    model = models.CharField(max_length=100)
    watch_type = models.CharField(max_length=100)
    price = models.IntegerField()
    serial_number = models.CharField(max_length=100)

    def __str__(self):
        return self.name