from django.db import models

# Create your models here.


class Vechile(models.Model):
    name = models.CharField(max_length=100)
    photo = models.ImageField(upload_to='vechiles/')
    description = models.TextField()

    def __str__(self):
        return self.name


