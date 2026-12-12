from django.shortcuts import render
from rest_framework.permissions import IsAuthenticated
# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from .serializers import (
    RegisterSerializer, UserSerializer, AdminUserSerializer, AddressSerializer
)
from .models import User, Address
from .serializers import (RegisterSerializer,UserSerializer,AddressSerializer)
from rest_framework import viewsets, permissions
from django.shortcuts import get_object_or_404

class ProfileAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)

    def patch(self, request):
        serializer = UserSerializer(request.user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400) 


class AddressViewSet(viewsets.ModelViewSet):
    serializer_class = AddressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Only return addresses belonging to the logged-in user
        return Address.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Automatically attach the logged-in user when creating
        serializer.save(user=self.request.user)


class RegisterAPIView(APIView):

    def post(self, request):

        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():

            user = serializer.save()

            return Response(
                {
                    "message": "User registered successfully",
                    "user": UserSerializer(user).data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )




class UserAPIView(APIView):
    permission_classes = [IsAdminUser]          # was IsAuthenticated

    def get(self, request, pk=None):
        if pk is None:
            users = User.objects.all()
            return Response(AdminUserSerializer(users, many=True).data)
        user = get_object_or_404(User, pk=pk)
        return Response(AdminUserSerializer(user).data)

    def patch(self, request, pk=None):
        if pk is None:
            return Response({"error": "User id is required for update"},
                            status=status.HTTP_400_BAD_REQUEST)
        user = get_object_or_404(User, pk=pk)
        # stop an admin locking themselves out
        if user == request.user and request.data.get('is_staff') is False:
            return Response({"error": "You cannot remove your own staff access."},
                            status=status.HTTP_400_BAD_REQUEST)
        serializer = AdminUserSerializer(user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk=None):
        if pk is None:
            return Response({"error": "User id is required for delete"},
                            status=status.HTTP_400_BAD_REQUEST)
        user = get_object_or_404(User, pk=pk)
        if user == request.user:
            return Response({"error": "You cannot delete your own account here."},
                            status=status.HTTP_400_BAD_REQUEST)
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


        

       