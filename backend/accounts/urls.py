from django.urls import path,include
from .views import RegisterAPIView, UserAPIView,AddressViewSet,ProfileAPIView
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

router = DefaultRouter()
router.register('addresses', AddressViewSet, basename='address')


urlpatterns = [
    path("register/", RegisterAPIView.as_view()),
    path("users/", UserAPIView.as_view()),
    path("users/<int:pk>/", UserAPIView.as_view()),
     path("profile/", ProfileAPIView.as_view()),
    path('login/', TokenObtainPairView.as_view()),      # ✅ login → returns access + refresh
    path('token/refresh/', TokenRefreshView.as_view()),  # ✅ refresh access token
    path('', include(router.urls)),
]