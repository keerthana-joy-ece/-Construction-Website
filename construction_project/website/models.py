
from django.db import models


class Consultation(models.Model):

    PROJECT_CHOICES = [
        ('Residential', 'Residential'),
        ('Commercial', 'Commercial'),
        ('Renovation', 'Renovation'),
        ('Interior', 'Interior'),
    ]

    LOCATION_CHOICES = [
        ('Chennai', 'Chennai'),
        ('Bangalore', 'Bangalore'),
        ('Hyderabad', 'Hyderabad'),
        ('Mumbai', 'Mumbai'),
        ('Delhi NCR', 'Delhi NCR'),
        ('Other Cities', 'Other Cities'),
    ]

    name = models.CharField(max_length=100)

    phone = models.CharField(max_length=15)

    project_type = models.CharField(
        max_length=50,
        choices=PROJECT_CHOICES
    )

    location = models.CharField(
        max_length=50,
        choices=LOCATION_CHOICES
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.project_type}"
class ContactMessage(models.Model):

    PROJECT_CHOICES = [
        ('Residential', 'Residential'),
        ('Commercial', 'Commercial'),
        ('Renovation', 'Renovation'),
        ('Interior', 'Interior'),
    ]

    LOCATION_CHOICES = [
        ('Chennai', 'Chennai'),
        ('Bangalore', 'Bangalore'),
        ('Hyderabad', 'Hyderabad'),
        ('Mumbai', 'Mumbai'),
        ('Delhi NCR', 'Delhi NCR'),
        ('Other Cities', 'Other Cities'),
    ]

    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    project_type = models.CharField(max_length=50, choices=PROJECT_CHOICES)
    location = models.CharField(max_length=50, choices=LOCATION_CHOICES)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.email}"