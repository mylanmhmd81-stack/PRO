from rest_framework import serializers
 

class EmployeeSerializer(serializers.ModelSerializer):
    employee_name = serializers.CharField(source='employee.name', read_only=True)
    class Meta:
          
         fields = '__all__'