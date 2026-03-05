from django.db import models

 

class Employee(models.Model):
    name = models.CharField(max_length=100)
    department = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    hire_date = models.DateField()
    salary = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=[('active', 'نشط'), ('inactive', 'غير نشط')])
    # يمكنك إضافة صورة لاحقًا
 

    def __str__(self):
        return f"{self.name} ({self.department})"
