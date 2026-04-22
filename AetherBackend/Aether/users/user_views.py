import json
import random
from django.http import JsonResponse
from django.shortcuts import get_object_or_404, render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from .models import Owner, User, Guest
from devices.models import House, Room, MonitorFixedDevice, MonitorVariableDevice
from notifs.models import Notification
from virtualenv.models import VirtualEnv  
from django.utils.timezone import now
from django.contrib.auth.hashers import make_password

def start(request):
    return render(request, 'start.html')

@csrf_exempt
def signup(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)

            # Validate required fields
            required_fields = ['first_name', 'last_name', 'email', 'phone', 'password', 'plan_type']
            if not all(field in data for field in required_fields):
                return JsonResponse({'error': 'Missing required fields'}, status=400)

            # Check if user already exists
            if User.objects.filter(username=data['email']).exists():
                return JsonResponse({'error': 'Email already registered'}, status=400)

            # Create user
            user = User.objects.create_user(
                username=data['email'],
                email=data['email'],
                password=data['password'],
                first_name=data['first_name'],
                last_name=data['last_name']
            )
            user.save()

            # Generate unique house code
            house_code = generate_unique_code()
            while Owner.objects.filter(house_id=house_code).exists():
                house_code = generate_unique_code()

            # Create owner and house
            owner = Owner.objects.create(user=user, plan_type=data['plan_type'], phone=data['phone'], house_id=house_code)
            house = House.objects.create(owner=owner, house_id=house_code)
            
            owner.save()
            house.save()

            login(request, user)
            return JsonResponse({'success': True, 'message': 'Signup successful'}, status=201)

        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)

    return JsonResponse({'error': 'Invalid request method'}, status=405)

@login_required
def tutorial(request):
    return render(request, 'tutorial.html')

@login_required
def guest_tutorial(request):
    return render(request, 'guest_tutorial.html')

@csrf_exempt
def ownerlogin(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        email = data.get('email')
        password = data.get('password')
        user = authenticate(request, username=email, password=password)
        
        if user is not None:
            login(request, user)
            return JsonResponse({'message': 'Login successful'}, status=200)
        else:
            return JsonResponse({'error': 'Invalid credentials'}, status=400)
    
    return JsonResponse({'error': 'Invalid request method'}, status=405)

@csrf_exempt
def guest_login(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            house_id = data.get('house_id')
            code = data.get('code')
            first_name = data.get('first_name', 'Guest')
            last_name = data.get('last_name', '')
            try:
                guest = Guest.objects.get(code=code, house_id=house_id)
                user = guest.user  
                if user:
                    if user.first_name in [None, "Guest"]:
                        user.first_name = first_name
                        user.last_name = last_name
                        user.save()
                    authenticated_user = authenticate(request, username=user.username, password=code)
                    if authenticated_user is not None:
                        login(request, authenticated_user)
                        return JsonResponse({'message': 'Guest logged in successfully'}, status=200)
                    else:
                        return JsonResponse({'error': 'Authentication failed'}, status=400)
                else:
                    return JsonResponse({'error': 'Guest account is missing a linked user'}, status=400)
            except Guest.DoesNotExist:
                return JsonResponse({'error': 'Invalid guest code or house ID'}, status=400)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON data'}, status=400)
    return JsonResponse({'error': 'Invalid request method'}, status=405)

@login_required
def home(request):
    user = request.user 
    
    alert_notifs = []
    for device in MonitorFixedDevice.objects.filter(device__room__house__owner__user=user):
        if device.state in ["'motion']", "'leak']"]:  
            state = device.state[1:-2]
            message = f"{device.device.name} detects {state}!"
            alert_notif = Notification.objects.create(user=user, message=message, type='alert', created_at=now(), is_read=False)
            alert_notifs.append(alert_notif)

    ve_notif = None
    current_temp = getattr(
        MonitorVariableDevice.objects.filter(
            device__room__house__owner__user=user, device__name="Temperature Sensor"
        ).first(),
        "state",
        0,
    )

    current_humidity = getattr(
        MonitorVariableDevice.objects.filter(
            device__room__house__owner__user=user, device__name="Humidity Sensor"
        ).first(),
        "state",
        0,
    )

    current_light = getattr(
        MonitorVariableDevice.objects.filter(
            device__room__house__owner__user=user, device__name="Light Intensity Sensor"
        ).first(),
        "state",
        0,
    )

    
    choice =  ' '
    name = ' '
    for ve in VirtualEnv.objects.all(): 
        if ((current_temp >= ve.temperature_condition and current_temp <= ve.temperature_condition + 60) and
            (current_humidity >= ve.humidity_condition and current_humidity <= ve.humidity_condition + 60) and
            (current_light >= ve.light_condition and current_light <= ve.light_condition + 60)):
            
            ve_notif = Notification.objects.create(user=user, message=ve.name, type='VE', created_at=now(), is_read=False)
            name = ve.name
            if name == 'Arctic':
                choice = 'warm'
                current_temp = current_temp - 30
            else:
                choice = 'cool'
    
            break 
        
    return render(request, 'home.html', {'temperature':current_temp, 'humidity':current_humidity, 'light_intensity':current_light, 'choice':choice, 'name':name, 'alert_notifs':alert_notifs, 've_notif':ve_notif})

@login_required
def my_guests(request):
    guests = Guest.objects.filter(owner=request.user.owner).exclude(user__first_name="Guest")

    if request.method == 'POST':
        guest_id = request.POST.get('guest_id')
        Guest.objects.filter(id=guest_id, owner=request.user.owner).delete()
        return redirect('my_guests')

    return render(request, 'my_guests.html', {'guests': guests})
from django.http import JsonResponse
import random

@csrf_exempt
@login_required
def add_guest(request):
    owner = Owner.objects.get(user=request.user)
    house = get_object_or_404(House, house_id=owner.house_id)
    all_rooms = list(house.rooms.values("room_id", "name"))  # Convert QuerySet to list of dicts

    current_guest_count = Guest.objects.filter(owner=owner).count()
    guest_limit = 10 if owner.plan_type == 'home' else 75

    if current_guest_count >= guest_limit:
        return JsonResponse({'error': f'You have reached the guest limit of {guest_limit} guests.'}, status=400)

    if request.method == 'POST':
        import json
        data = json.loads(request.body.decode("utf-8"))  # Get JSON from React Native
        selected_room_ids = data.get('rooms', [])
        departure_date = data.get('departure_date', None)

        if not selected_room_ids:
            return JsonResponse({'error': 'Please select at least one room.'}, status=400)

        code = generate_unique_code()
        while Guest.objects.filter(code=code).exists():
            code = generate_unique_code()
        u_code = generate_unique_code()
        while User.objects.filter(username=u_code).exists():
            u_code = generate_unique_code()

        guest_user = User.objects.create_user(
            username=u_code,
            email="none",
            password=str(code),
            first_name="Guest",
            last_name="User"
        )
        guest = Guest.objects.create(
            owner=owner,
            user=guest_user,
            code=code,
            house_id=owner.house_id,
            departure_date=departure_date
        )

        for room_id in selected_room_ids:
            try:
                room = house.rooms.get(room_id=room_id)
                guest.allowed_rooms.add(room)
            except Room.DoesNotExist:
                print(f"Room with ID {room_id} does not exist.")

        return JsonResponse({'code': code, 'house': owner.house_id, 'guest_id': guest.id})

    print(all_rooms)
    return JsonResponse({'rooms': all_rooms})

def generate_unique_code():
    return random.randint(10000000, 99999999)


@csrf_exempt
@login_required
def delete_guest(request, guest_id):
    owner = Owner.objects.get(user=request.user)
    guest = get_object_or_404(Guest, id=guest_id, owner=owner)

    guest.delete()
    return JsonResponse({'message': 'Guest code expired and was deleted.'})


@login_required
def guest_home(request):
    try:
        guest = Guest.objects.get(user=request.user)
    except Guest.DoesNotExist:
        return render(request, 'guest_home.html', {'error': 'Guest not found.'})

    allowed_rooms = guest.allowed_rooms.prefetch_related('devices')
    return render(request, 'guest_home.html', {'rooms':allowed_rooms})

@login_required
def settings(request):
    return render(request, 'settings.html')

@csrf_exempt
@login_required
def logout_view(request):
    if request.method == 'POST':
        logout(request)
        print("logged out")
        return JsonResponse({'message': 'Logged out successfully'}, status=200)
    return JsonResponse({'error': 'Invalid request method'}, status=405)

@login_required
def guest_logout_view(request):
    try:
        guest = Guest.objects.get(user=request.user)
        guest_user = request.user
        guest.delete()
        guest_user.delete()
    except Guest.DoesNotExist:
        pass  
    
    logout(request)
    return redirect('start')

def password_reset_view(request):
    if request.method == "POST":
        email = request.POST.get("email")
        user = User.objects.filter(email=email).first()
        
        if user:
            return render(request, "password_reset.html", {"reset_sent": True})

        else:
            return render(request, "password_reset.html", {"error": "Email not found."})
    
    return render(request, "password_reset.html")

@csrf_exempt
@login_required
def account(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            user = request.user
            user.first_name = data.get("first_name", user.first_name)
            user.last_name = data.get("last_name", user.last_name)
            user.email = data.get("email", user.email)
            user.owner.phone = data.get("phone", user.owner.phone)  
            if data.get("password"):
                user.password = make_password(data["password"])  
            user.save()
            user.owner.save() 
            return JsonResponse({"message": "Account updated successfully"}, status=200)
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON data"}, status=400)
    elif request.method == "GET":
        user = request.user
        return JsonResponse({
            "first_name": user.first_name,
            "last_name": user.last_name,
            "email": user.email,
            "phone": getattr(user.owner, "phone", ""),
        }, status=200)

    return JsonResponse({"error": "Invalid request method"}, status=405)

@csrf_exempt
@login_required
def delete_account(request):
    if request.method == "POST":
        user = request.user
        user.delete()
        logout(request)
        return JsonResponse({"message": "Account deleted successfully"}, status=200)

    return JsonResponse({"error": "Invalid request"}, status=400)

def contact_support(request):
    if request.method == "POST":
        return render(request, "contact_support.html", {"success": "We will get back to you within 24 hours, so keep an eye on your email inbox!"})
    
    return render(request, "contact_support.html")