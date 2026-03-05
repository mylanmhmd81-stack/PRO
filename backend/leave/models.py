from django.db import models
 
from employees.models import Employee

class Leave(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='leaves')
    type = models.CharField(max_length=50, choices=[
        ('سنوية', 'سنوية'),
        ('مرضية', 'مرضية'),
        ('اضطرارية', 'اضطرارية'),
        ('أخرى', 'أخرى')
    ])
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(max_length=20, default='قيد المراجعة')
    reason = models.TextField(blank=True)

    def __str__(self):
        return f"{self.employee.name} - {self.type} - {self.start_date}"
