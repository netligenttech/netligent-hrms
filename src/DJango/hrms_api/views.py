from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import viewsets, status
from django.utils import timezone
from django.http import HttpResponse, JsonResponse
from datetime import datetime, date, time
import requests
import json
from django.views.decorators.csrf import csrf_exempt

from core.models import Employee, Admin, Attendance, Leave, Announcement, Notification, Payroll
from hrms_api.serializers import (
    EmployeeSerializer, AdminSerializer, AttendanceSerializer, LeaveSerializer,
    AnnouncementSerializer, NotificationSerializer, PayrollSerializer
)

# Clerk API Configuration
CLERK_SECRET_KEY = "sk_test_4mMnhr78gdJGPmM79L0YbieF79oSL35RITI2sIuMOv"
CLERK_API_URL = "https://api.clerk.com/v1/users"

# Admin ViewSet
class AdminViewSet(viewsets.ModelViewSet):
    queryset = Admin.objects.all()
    serializer_class = AdminSerializer

# --- Employee Attendance API ---
@api_view(['POST'])
def employee_clock_in(request):
    """Employee marks attendance (Clock In)"""
    data = request.data.copy()
    emp_id = data.get("employee")
    date_str = data.get("date")
    status_val = data.get("status", "Present")
    if not emp_id or not date_str:
        return Response({"error": "employee and date required"}, status=400)
    try:
        emp_obj = Employee.objects.get(pk=emp_id)
    except Employee.DoesNotExist:
        return Response({"error": "Employee not found"}, status=404)
    # Prevent duplicate attendance for same day
    att, created = Attendance.objects.get_or_create(employee=emp_obj, date=date_str, defaults={"status": status_val})
    if not created:
        return Response({"error": "Attendance already marked for today"}, status=400)
    att.status = status_val
    att.clock_in = timezone.now().time()
    att.save()
    # Notify admin
    admin_obj = Admin.objects.first()
    Notification.objects.create(
        employee=emp_obj,
        message=f"{emp_obj.name} checked in as '{status_val}' on {date_str}.",
        created_at=timezone.now()
    )
    return Response({"success": True, "attendance_id": att.id})

@api_view(['GET'])
def employee_attendance_records(request):
    """Employee views their own attendance records"""
    emp_id = request.GET.get("employee_id")
    if not emp_id:
        return Response({"error": "employee_id required"}, status=400)
    records = Attendance.objects.filter(employee_id=emp_id).order_by("-date")
    data = [
        {
            "date": r.date,
            "clock_in": r.clock_in,
            "clock_out": r.clock_out,
            "status": r.status,
            "hours": (datetime.combine(date.today(), r.clock_out) - datetime.combine(date.today(), r.clock_in)).seconds // 3600 if r.clock_in and r.clock_out else None
        }
        for r in records
    ]
    return Response(data)

# --- Admin Attendance API ---
@api_view(['GET'])
def admin_attendance_list(request):
    """Admin views all attendance records"""
    records = Attendance.objects.select_related("employee").order_by("-date")
    data = [
        {
            "employee": r.employee.name,
            "employee_id": r.employee.id,
            "date": r.date,
            "clock_in": r.clock_in,
            "clock_out": r.clock_out,
            "status": r.status,
            "hours": (datetime.combine(date.today(), r.clock_out) - datetime.combine(date.today(), r.clock_in)).seconds // 3600 if r.clock_in and r.clock_out else None
        }
        for r in records
    ]
    return Response(data)

@api_view(['GET'])
def admin_dashboard_stats(request):
    """Admin dashboard summary"""
    total_employees = Employee.objects.count()
    total_attendance = Attendance.objects.count()
    present_today = Attendance.objects.filter(date=timezone.now().date(), status="Present").count()
    absent_today = Attendance.objects.filter(date=timezone.now().date(), status="Absent").count()
    return Response({
        "total_employees": total_employees,
        "total_attendance": total_attendance,
        "present_today": present_today,
        "absent_today": absent_today
    })

# Dashboard View
@api_view(['GET'])
def dashboard_view(request):
    employee_id = request.GET.get('employee_id')
    data = {
        'totalLeaves': 5,
        'presentDays': 20,
        'totalHours': 160,
    }
    return Response(data)

# Meetings View
@api_view(['GET'])
def meetings_view(request):
    employee_id = request.GET.get('employee_id')
    data = [
        {'title': 'Team Sync', 'date': timezone.now().date(), 'time': '10:00 AM'},
        {'title': 'Project Review', 'date': timezone.now().date(), 'time': '2:00 PM'},
    ]
    return Response(data)

# Home View
def home(request):
    return HttpResponse("<h2>Welcome to the HRMS API. Visit <a href='/api/'>/api/</a> for the API endpoints.</h2>")

# =======================
# ViewSets for REST APIs
# =======================

class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer

    def create(self, request, *args, **kwargs):
        print("=== EMPLOYEE CREATE KARNE KA CALL AAYA ===")
        data = request.data.copy()
        print("Request ka data:", data)
        
        # Clerk ke liye password extract karo, data se remove karne se pehle
        password = data.get("password")
        print("Password extract hua:", bool(password))
        
        # Password fields ko remove karo kyunki Employee model mein password store nahi hota
        data.pop("password", None)
        data.pop("confirmPassword", None)
        
        # joinDate ke liye date conversion handle karo
        if data.get("joinDate"):
            try:
                from datetime import datetime
                # String date ko proper format mein convert karo
                date_obj = datetime.strptime(data["joinDate"], "%Y-%m-%d").date()
                data["joinDate"] = date_obj
            except (ValueError, TypeError) as e:
                print(f"Date conversion mein error: {e}")
                # Agar date conversion fail hota hai, to None set karo
                data["joinDate"] = None
        
        # Required fields ko validate karo
        required_fields = ["name", "position", "department"]
        missing_fields = []
        for field in required_fields:
            if not data.get(field) or data.get(field).strip() == "":
                missing_fields.append(field)
        
        if missing_fields:
            return Response({
                "error": "Zaroori fields missing hain",
                "missing_fields": missing_fields
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Step 1: Pehle local database mein employee create karo
        serializer = self.get_serializer(data=data)
        print("Data validate ho raha hai:", data)
        if serializer.is_valid():
            try:
                employee = serializer.save()
                print("Database mein employee create ho gaya:", employee.id)
                
                # Step 2: Clerk mein bhi create karne ki koshish karo (optional) - lekin fail na ho agar kaam nahi karta
                if password and data.get("email"):
                    try:
                        clerk_payload = {
                            "email_address": [data.get("email")],
                            "password": password,
                            "first_name": data.get("name", "").split(" ")[0] if data.get("name") else "",
                            "last_name": " ".join(data.get("name", "").split(" ")[1:]) if data.get("name") and len(data.get("name", "").split(" ")) > 1 else "",
                        }
                        print("Clerk payload:", clerk_payload)

                        headers = {
                            "Authorization": f"Bearer {CLERK_SECRET_KEY}",
                            "Content-Type": "application/json"
                        }
                        print("Clerk headers:", headers)

                        print("Clerk API call kar rahe hain:", CLERK_API_URL)
                        clerk_response = requests.post(CLERK_API_URL, headers=headers, json=clerk_payload, timeout=10)
                        print("Clerk response status:", clerk_response.status_code)
                        print("Clerk response body:", clerk_response.text)
                        
                        if clerk_response.status_code == 201:
                            print("Clerk mein bhi employee successfully create ho gaya")
                        else:
                            print("Clerk creation fail hua lekin locally employee create ho gaya")
                            try:
                                error_details = clerk_response.json()
                                print("Clerk error details:", error_details)
                            except:
                                print("Clerk error response parse nahi kar paye")
                            
                    except requests.exceptions.RequestException as e:
                        print("Clerk API call fail hua (network error):", str(e))
                        print("Locally employee create hua lekin Clerk fail hua")
                    except Exception as e:
                        print("Clerk API call fail hua (other error):", str(e))
                        print("Locally employee create hua lekin Clerk fail hua")
                else:
                    print("Password ya email nahi diya gaya, Clerk creation skip kar rahe hain")
                
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            except Exception as e:
                print("Database mein employee save karne mein error:", str(e))
                return Response({"error": "Database mein employee create karne mein fail hua"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        else:
            print("Serializer errors:", serializer.errors)
            # Detailed error information return karo
            error_response = {
                "error": "Validation fail hui",
                "details": serializer.errors
            }
            return Response(error_response, status=status.HTTP_400_BAD_REQUEST)

class AttendanceViewSet(viewsets.ModelViewSet):
    queryset = Attendance.objects.all()
    serializer_class = AttendanceSerializer

class LeaveViewSet(viewsets.ModelViewSet):
    queryset = Leave.objects.all()
    serializer_class = LeaveSerializer

    def create(self, request, *args, **kwargs):
        data = request.data.copy()
        if isinstance(data.get("employee"), list):
            data["employee"] = data["employee"][0]
        serializer = self.get_serializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def partial_update(self, request, *args, **kwargs):
        instance = self.get_object()
        old_status = instance.status
        response = super().partial_update(request, *args, **kwargs)
        new_status = response.data.get('status')
        if new_status and new_status != old_status:
            # Create notification for employee
            Notification.objects.create(
                employee=instance.employee,
                message=f"Your leave request from {instance.start_date} to {instance.end_date} was {new_status.lower()}.",
                type="leave",
                status="unread"
            )
        return response

class AnnouncementViewSet(viewsets.ModelViewSet):
    queryset = Announcement.objects.all()
    serializer_class = AnnouncementSerializer

class NotificationViewSet(viewsets.ModelViewSet):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer

class PayrollViewSet(viewsets.ModelViewSet):
    queryset = Payroll.objects.all()
    serializer_class = PayrollSerializer

@csrf_exempt
def create_employee(request):
    if request.method == "POST":
        data = json.loads(request.body)

        clerk_payload = {
            "email_address": [data["email"]],
            "password": data["password"],
            "first_name": data.get("name", "").split(" ")[0],
            "last_name": " ".join(data.get("name", "").split(" ")[1:]),
        }

        headers = {
            "Authorization": f"Bearer {CLERK_SECRET_KEY}",
            "Content-Type": "application/json"
        }

        clerk_response = requests.post(CLERK_API_URL, headers=headers, json=clerk_payload)
        print("Clerk response status:", clerk_response.status_code)
        print("Clerk response body:", clerk_response.text)

        if clerk_response.status_code == 201:
            employee = Employee.objects.create(
                name=data["name"],
                email=data["email"],
                position=data["position"],
                department=data["department"],
            )
            return JsonResponse({"message": "Employee created and registered with Clerk"}, status=201)
        else:
            return JsonResponse({
                "error": "Clerk registration failed",
                "details": clerk_response.json()
            }, status=500)

    return JsonResponse({"error": "Invalid request method"}, status=405)

def settings_view(request):
    data = {
        "site_name": "Rebirth HRMS",
        "version": "1.0.0",
    }
    return JsonResponse(data)