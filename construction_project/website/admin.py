from django.contrib import admin
from .models import Consultation, ContactMessage


@admin.register(Consultation)
class ConsultationAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'phone',
        'project_type',
        'location',
        'created_at',
    )

    search_fields = ('name', 'phone')
    list_filter = ('project_type', 'location')


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone', 'project_type', 'location', 'created_at')
    list_filter = ('project_type', 'location', 'created_at')
    search_fields = ('name', 'email', 'phone')