from django.db import models
from django.contrib.auth.models import User
from advertisement.models import Advertisement


class Applicant(models.Model):
    user = models.OneToOneField(
        to=User,
        on_delete=models.CASCADE,
    )
    jobs = models.ManyToManyField(Advertisement)
    full_name = models.CharField(max_length=127)
    email = models.EmailField()
    phone = models.CharField(max_length=127)
    birth = models.DateField(null=True, blank=True)
    gender = models.CharField(max_length=127, choices={'M': 'Male', 'F': 'Female'})
    marital_status = models.CharField(max_length=127, choices={'S': 'Single', 'M': 'Married'})
    location = models.CharField(max_length=127)
    degree = models.CharField(max_length=127)
    experience = models.CharField(max_length=127)
    skills = models.CharField(max_length=127)
    status = models.CharField(max_length=127)

    def __str__(self):
        return self.full_name
