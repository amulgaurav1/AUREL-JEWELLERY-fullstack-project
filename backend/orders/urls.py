from django.urls import path
from .views import CheckoutAPIView, OrderListAPIView, OrderDetailAPIView, AdminOrderStatusUpdateAPIView

urlpatterns = [
    path('checkout/', CheckoutAPIView.as_view()),
    path('orders/', OrderListAPIView.as_view()),
    path('orders/<int:pk>/', OrderDetailAPIView.as_view()),
    path('orders/<int:pk>/status/', AdminOrderStatusUpdateAPIView.as_view()),
]