from django.shortcuts import render

def home(request):
    return render(request, 'website/index.html')


def services(request):
    return render(request, 'website/services.html')


def projects(request):
    return render(request, 'website/projects.html')


def about(request):
    return render(request, 'website/about.html')


def contact(request):



    if request.method == 'POST':

        name = request.POST.get('name', '').strip()
        email = request.POST.get('email', '').strip()
        phone = request.POST.get('phone', '').strip()
        project_type = request.POST.get('project_type', '')
        location = request.POST.get('location', '')
        message = request.POST.get('message', '').strip()

        if not all([name, email, phone, project_type, location, message]):
            messages.error(request, 'Please fill in all the fields.')

        elif not phone.isdigit() or len(phone) != 10:
            messages.error(request, 'Please enter a valid 10-digit phone number.')

        else:
            ContactMessage.objects.create(
                name=name,
                email=email,
                phone=phone,
                project_type=project_type,
                location=location,
                message=message
            )

            messages.success(
                request,
                'Your message has been sent successfully!'
            )

            return redirect('contact')

   

    return render(request, 'website/contact.html')


from django.shortcuts import render, redirect
from django.contrib import messages
from .models import  Consultation, ContactMessage


def book_consultation(request):

    if request.method == 'POST':

        name = request.POST.get('name', '').strip()
        phone = request.POST.get('phone', '').strip()
        project_type = request.POST.get('project_type', '')
        location = request.POST.get('location', '')

        if not name or not phone or not project_type or not location:
            messages.error(request, 'Please fill in all the fields.')

        elif not phone.isdigit() or len(phone) != 10:
            messages.error(request, 'Please enter a valid 10-digit phone number.')

        else:
            Consultation.objects.create(
                name=name,
                phone=phone,
                project_type=project_type,
                location=location
            )

            messages.success(
                request,
                'Your consultation has been booked successfully!'
            )

            return redirect('home')

    return redirect('home')
