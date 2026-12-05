from django.db import models

# Create your models here.
from django.db import models


class Project(models.Model):

    STATUS_CHOICES = [
        ('progress', 'In Progress'),
        ('review', 'In Review'),
        ('done', 'Completed'),
    ]

    name = models.CharField(max_length=100)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='progress'
    )

    progress = models.IntegerField(default=5)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
