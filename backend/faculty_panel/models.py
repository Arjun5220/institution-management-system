from django.db import models

# Create your models here.
from django.conf import settings


class Faculty(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='faculty_profile'
    )

    department = models.CharField(max_length=100)

    def __str__(self):
        return self.user.username