from django.contrib import admin
from .models import Order,Customer,Product,user,Employee,Sales
# Register your models here.
admin.site.register(Order)
admin.site.register(Customer)
admin.site.register(Product)
admin.site.register(user)
admin.site.register(Employee)
admin.site.register(Sales)

