from django.db import models
from django.contrib.auth.models import User

class Client(models.Model):
    name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class ServiceQuote(models.Model):
    STATUS_CHOICES = [
        ('DRAFT', 'Draft'),
        ('SENT', 'Sent'),
        ('ACCEPTED', 'Accepted'),
        ('REJECTED', 'Rejected'),
    ]
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='quotes')
    title = models.CharField(max_length=255)
    description = models.TextField()
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='DRAFT')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} - {self.client.name}"

class Budget(models.Model):
    quote = models.OneToOneField(ServiceQuote, on_delete=models.CASCADE, related_name='budget')
    details = models.TextField()
    approved_amount = models.DecimalField(max_digits=10, decimal_places=2)
    approved_date = models.DateField(auto_now_add=True)
    
    def __str__(self):
        return f"Budget for {self.quote.title}"

class Project(models.Model):
    STATUS_CHOICES = [
        ('PLANNING', 'Planning'),
        ('IN_PROGRESS', 'In Progress'),
        ('COMPLETED', 'Completed'),
        ('ON_HOLD', 'On Hold'),
    ]
    budget = models.OneToOneField(Budget, on_delete=models.CASCADE, related_name='project')
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PLANNING')
    notes = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Project: {self.budget.quote.title}"
