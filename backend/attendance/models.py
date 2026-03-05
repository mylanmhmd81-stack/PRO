from django.db import models

 
from employees.models import Employee

class Attendance(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='attendances')
    date = models.DateField()
    check_in = models.TimeField()
    check_out = models.TimeField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=[('present', 'حاضر'), ('absent', 'غياب'), ('late', 'متأخر')])

    def __str__(self):
        return f"{self.employee.name} - {self.date}"
