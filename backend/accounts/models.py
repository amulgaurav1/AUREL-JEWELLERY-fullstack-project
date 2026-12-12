from django.db import models
from django.contrib.auth.models import AbstractUser,BaseUserManager


class UserManager(BaseUserManager):

    def create_user(self, email, password=None, **extra_fields):

        if not email:
            raise ValueError("Email is required")

        email = self.normalize_email(email)

        user = self.model(
            email=email,
            **extra_fields
        )

        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_superuser(self, email, password=None, **extra_fields):

        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        return self.create_user(
            email=email,
            password=password,
            **extra_fields
        )

class User(AbstractUser):
    username=None
    email=models.EmailField(unique=True)
    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []
    objects = UserManager()  #inheritance bcz parent is usemanager
    def __str__(self):
        return self.email


class Address(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="addresses")

    # Recipient details — who this delivery is actually for
    recipient_first_name = models.CharField(max_length=100, blank=True, default='')
    recipient_last_name = models.CharField(max_length=100, blank=True, default='')
    phone_number = models.CharField(max_length=15,null=True)

    # Address details
    address_line = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    pincode = models.CharField(max_length=10)

    label = models.CharField(max_length=50, blank=True)  # e.g. "Home", "Office", "Mom's House"
    is_default = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.recipient_first_name} {self.recipient_last_name} - {self.city}"
