from django.contrib import admin
from .models import User
from .models import Address
admin.site.register(User)


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ('recipient_first_name', 'recipient_last_name', 'city', 'user', 'is_default')
    search_fields = ('recipient_first_name', 'recipient_last_name', 'city', 'user__email')