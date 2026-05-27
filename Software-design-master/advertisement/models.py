from django.db import models
from django.utils import timezone
from employer.models import Employer


class Advertisement(models.Model):
    employer = models.ForeignKey(
        to=Employer,
        on_delete=models.CASCADE,
        related_name='ads',
    )
    title = models.CharField(max_length=255)
    category = models.CharField(max_length=255)
    location = models.CharField(max_length=255)
    type = models.CharField(max_length=255)
    experience = models.CharField(max_length=255)
    salary = models.CharField(max_length=255)
    description = models.TextField()
    skills = models.CharField(max_length=255)
    published = models.DateTimeField(default=timezone.now)
    active = models.BooleanField()

    def __str__(self):
        return self.title
