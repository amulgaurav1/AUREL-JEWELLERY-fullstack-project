from django.urls import path
from .views import CreateRazorpayOrderAPIView, VerifyPaymentAPIView

urlpatterns = [
    path('payments/create-order/', CreateRazorpayOrderAPIView.as_view()),
    path('payments/verify/', VerifyPaymentAPIView.as_view()),
]