from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    SalesViewSet,
    ExpenseViewSet,
    ProductViewSet,
    EmployeeViewSet,
    UserViewSet,
    AnalyticsKPIAPIView,
    AnalyticsMergedTrendsAPIView,
    AnalyticsRecommendationsAPIView,
    LoginAPIView,
    logout_view,
)

router = DefaultRouter()
router.register(r"sales", SalesViewSet, basename="sales")
router.register(r"expenses", ExpenseViewSet, basename="expenses")
router.register(r"products", ProductViewSet, basename="products")
router.register(r"employee", EmployeeViewSet, basename="employee")
router.register(r"users", UserViewSet, basename="users")

urlpatterns = [
    path("", include(router.urls)),
    path("analytics/kpi/", AnalyticsKPIAPIView.as_view(), name="analytics-kpi"),
    path("analytics/sales-trends/", AnalyticsMergedTrendsAPIView.as_view(), name="analytics-sales-trends"),
    path("analytics/merged-trends/", AnalyticsMergedTrendsAPIView.as_view(), name="analytics-merged-trends"),
    path("analytics/recommendations/", AnalyticsRecommendationsAPIView.as_view(), name="analytics-recommendations"),
    path("auth/login/", LoginAPIView.as_view(), name="auth-login"),
    path("auth/logout/", logout_view, name="auth-logout"),
]



