from rest_framework import serializers
from .models import User, Address


class RegisterSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            "first_name",
            "last_name",
            "email",
            "password",
        ]
        extra_kwargs = {
            "password": {
                "write_only": True
            }
        }

    def create(self, validated_data):
        user = User.objects.create_user(
            email=validated_data["email"],
            password=validated_data["password"],
            first_name=validated_data["first_name"],
            last_name=validated_data["last_name"],
        )

        return user


class UserSerializer(serializers.ModelSerializer):
    """Used for a user's own profile. is_staff can never be changed here."""
    class Meta:
        model = User
        fields = ["id", "first_name", "last_name", "email", "is_staff"]
        read_only_fields = ["id", "is_staff"]


class AdminUserSerializer(UserSerializer):
    """Used only by admin-only endpoints, so staff can grant or revoke is_staff."""
    class Meta(UserSerializer.Meta):
        read_only_fields = ["id"]


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = [
            'id', 'recipient_first_name', 'recipient_last_name', 'phone_number',
            'address_line', 'city', 'state', 'pincode', 'label', 'is_default',
        ]
