from django.shortcuts import render

from rest_framework import viewsets
from .models import Salary
from .serializers import SalarySerializer

class SalaryViewSet(viewsets.ModelViewSet):
    queryset = Salary.objects.all().order_by('-month')
    serializer_class = SalarySerializer 
