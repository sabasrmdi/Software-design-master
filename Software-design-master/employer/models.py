from django.db import models
from django.contrib.auth.models import User


class Employer(models.Model):
    user = models.OneToOneField(
        to=User,
        on_delete=models.CASCADE,
    )
    title = models.CharField(max_length=255, primary_key=True)
    email = models.EmailField()
    location = models.CharField(max_length=127)
    type = models.CharField(max_length=255)
    phone = models.CharField(max_length=127)
    website = models.URLField()
    description = models.TextField()

    def __str__(self):
        return self.title
