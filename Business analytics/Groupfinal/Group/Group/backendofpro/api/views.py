from datetime import datetime
from collections import defaultdict
from decimal import Decimal

from django.db.models import Sum, Count
from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Sales, Expense, Product, Employee, user
from .serializers import (
    SalesSerializer,
    ExpenseSerializer,
    ProductSerializer,
    EmployeeSerializer,
    UserSerializer,
)


class SalesViewSet(viewsets.ModelViewSet):
    queryset = Sales.objects.all().order_by("id")
    serializer_class = SalesSerializer


class ExpenseViewSet(viewsets.ModelViewSet):
    queryset = Expense.objects.all().order_by("id")
    serializer_class = ExpenseSerializer


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by("id")
    serializer_class = ProductSerializer


class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all().order_by("id")
    serializer_class = EmployeeSerializer


class UserViewSet(viewsets.ModelViewSet):
    queryset = user.objects.all().order_by("id")
    serializer_class = UserSerializer


class LoginAPIView(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")
        if not email or not password:
            return Response({"detail": "Email and password are required."}, status=status.HTTP_400_BAD_REQUEST)
        try:
            u = user.objects.get(email=email)
        except user.DoesNotExist:
            return Response({"detail": "Invalid credentials."}, status=status.HTTP_400_BAD_REQUEST)
        if u.password != password:
            return Response({"detail": "Invalid credentials."}, status=status.HTTP_400_BAD_REQUEST)
        return Response({"email": u.email, "userId": u.id, "role": u.role}, status=status.HTTP_200_OK)

def _parse_sales_date(date_str: str):
    if not date_str:
        return None
    for fmt in ("%Y-%m-%d", "%d-%m-%Y", "%d/%m/%Y", "%m/%d/%Y"):
        try:
            return datetime.strptime(date_str, fmt).date()
        except Exception:
            continue
    return None


class AnalyticsKPIAPIView(APIView):
    def get(self, request):
        from django.db.models import F

        sales_sum = Sales.objects.aggregate(total=Sum("amount"))["total"] or Decimal("0")
        sales_count = Sales.objects.aggregate(cnt=Count("id"))["cnt"] or 0
        expenses_sum = Expense.objects.aggregate(total=Sum("amount"))["total"] or Decimal("0")
        profit = sales_sum - expenses_sum

        low_stock_products = Product.objects.filter(stock_quantity__lte=F("low_stock_threshold")).count()

        return Response(
            {
                "totalSales": float(sales_sum),
                "salesCount": int(sales_count),
                "totalExpenses": float(expenses_sum),
                "profit": float(profit),
                "lowStockProducts": int(low_stock_products),
            }
        )


class AnalyticsMergedTrendsAPIView(APIView):
    def get(self, request):
        sales_by_date = defaultdict(Decimal)
        for s in Sales.objects.all().only("date", "amount"):
            d = _parse_sales_date(s.date)
            if not d:
                continue
            key = d.isoformat()
            sales_by_date[key] += s.amount or Decimal("0")

        expenses_by_date = defaultdict(Decimal)
        for e in Expense.objects.all().only("date", "amount"):
            key = e.date.isoformat() if e.date else None
            if not key:
                continue
            expenses_by_date[key] += e.amount or Decimal("0")

        all_dates = sorted(set(list(sales_by_date.keys()) + list(expenses_by_date.keys())))

        result = []
        for d in all_dates:
            sales_total = sales_by_date.get(d, Decimal("0"))
            expense_total = expenses_by_date.get(d, Decimal("0"))
            profit = sales_total - expense_total
            result.append(
                {
                    "date": d,
                    "sales": float(sales_total),
                    "expenses": float(expense_total),
                    "profit": float(profit),
                }
            )

        return Response(result)


class AnalyticsRecommendationsAPIView(APIView):
    def get(self, request):
        from django.db.models import F

        low_stock = (
            Product.objects.filter(stock_quantity__lte=F("low_stock_threshold"))
            .values("name", "stock_quantity", "low_stock_threshold")
            .order_by("stock_quantity")[:10]
        )

        top_products_qs = (
            Sales.objects.values("product").annotate(total=Sum("amount")).order_by("-total")[:5]
        )
        top_products = [
            {"product": row["product"], "total": float(row["total"] or 0)} for row in top_products_qs
        ]

        return Response({"productsToRestock": list(low_stock), "topProducts": top_products})


@api_view(["POST"])  # Dummy logout endpoint
def logout_view(request):
    return Response({"status": "ok"}, status=status.HTTP_200_OK)


