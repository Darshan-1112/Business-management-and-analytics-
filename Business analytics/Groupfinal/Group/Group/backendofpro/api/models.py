from django.db import models
from django.core.validators import RegexValidator, EmailValidator
class Customer(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)

class Product(models.Model):
    name = models.CharField(max_length=500)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    desc=models.TextField(default='good !')
    stock_quantity = models.IntegerField(default=0)
    low_stock_threshold = models.IntegerField(default=10)
    supplier = models.CharField(max_length=255, default='Unknown Supplier')
    
    def __str__(self):
        return self.name

class Order(models.Model):
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()
    order_date = models.DateTimeField(auto_now_add=True)

class user(models.Model):
    ROLE_CHOICES = (
        ('Admin', 'Admin'),
        ('Manager', 'Manager'),
        ('Employee', 'Employee'),
        ('Client', 'Client'),
    )
    email=models.EmailField(default=False,unique=True)
    password=models.CharField(max_length=30)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='Employee')

    def __str__(self):
        return self.email
    
    
class Employee(models.Model):
    name = models.CharField(max_length=900, default='fill name')
    employeeId = models.CharField(max_length=900)
    designation = models.TextField(default='Admin Office')
    department = models.CharField(max_length=900)
    email = models.EmailField(
        validators=[EmailValidator(message="Please enter a valid email address")]
    )
    phone = models.CharField(
        max_length=10,
        validators=[RegexValidator(regex=r'^\d{10}$', message="Phone number must be exactly 10 digits")]
    )
    address = models.TextField(default='fill the address')
    jobTitle = models.TextField(default='HR')
    reportsTo = models.TextField(default='reports to manager')
    jobDescription = models.TextField(default='work time to time and good salary')

    def __str__(self):
        return self.name 
    
class Sales(models.Model):
    product=models.CharField(max_length=500)
    date=models.CharField(max_length=100,default='22-09-2024')
    amount=models.DecimalField(max_digits=30,decimal_places=4)
    employee = models.ForeignKey('Employee', on_delete=models.SET_NULL, null=True, blank=True, related_name='sales')
    
    def __str__(self):
        return self.product

class Invoice(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='invoices')
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=50, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

class Payment(models.Model):
    invoice = models.ForeignKey(Invoice, on_delete=models.CASCADE, related_name='payments')
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    date = models.DateTimeField(auto_now_add=True)

class Payroll(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='payrolls')
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    date = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=20, default='Paid')
    notes = models.TextField(blank=True)

    def __str__(self):
        return f"Payroll({self.employee.name}) - {self.amount}"

class Expense(models.Model):
    category = models.CharField(max_length=100)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    date = models.DateField(auto_now_add=True)
    notes = models.TextField(blank=True)

"""
Activity log removed per requirements.
"""