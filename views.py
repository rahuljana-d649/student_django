from django.shortcuts import render, redirect
from django.http import HttpRequest, HttpResponse, JsonResponse

student_list = []

def generate_id():
    if not student_list:
        return "S001"
    last_id = student_list[-1]["student_id"]
    number = int(last_id[1:])+1
    return f"S{number:03d}"

def home(request: HttpRequest)->HttpResponse:
    student_count=len(student_list)

    return render(request, "student/home.html", {"student_count": student_count})

def add_student(request: HttpRequest)->HttpResponse:
    if request.method == "POST":
        s_id = request.POST.get("student_id")
        s_name = request.POST.get("student_name")
        s_dob = request.POST.get("student_dob")
        s_gender = request.POST.get("student_gender")
        s_mobile = request.POST.get("student_mobile")
        s_email = request.POST.get("student_email")
        s_state = request.POST.get("student_state")

        if not all({s_id, s_name, s_dob, s_gender, s_mobile, s_email, s_state }):
            return JsonResponse({
                "status": "error",
                "message": "All Fields required!"
            })
        
        if student_list:
            for student in student_list:
                if student["student_email"] == s_email and student["student_id"]!= s_id:
                    return JsonResponse({
                        "status": "error",
                        "message": "Email Already Exists!"
                    })
                
        for student in student_list:
            if student["student_id"] == s_id:
                student.update({
                    "student_name": s_name,
                    "student_dob": s_dob,
                    "student_gender": s_gender,
                    "student_mobile": s_mobile,
                    "student_email": s_email,
                    "student_state": s_state
                })

                return JsonResponse({
                    "status": "success",
                    "message": "Student Updated Successfully!",
                    "is_edit": True
                })

        student_info={
            "student_id": s_id,
            "student_name": s_name,
            "student_dob": s_dob,
            "student_gender": s_gender,
            "student_mobile": s_mobile,
            "student_email": s_email,
            "student_state": s_state

        }


        student_list.append(student_info)
        return JsonResponse({
            "status": "success",
            "message": "Student Added Successfully!",
            "is_edit": False,
            "next_id": generate_id()
        })
    return render(request, "student/add_student.html",{
        "is_edit": False,
        "student_id": generate_id()
    })

def all_students(request: HttpRequest)->HttpResponse:
    return render(request, "student/view_student.html", {"students": student_list})

def edit_student(request, student_id):
    student_data= None
    for student in student_list:
        if student["student_id"] == student_id:
            student_data = student
            break

    return render(request, "student/add_student.html", {"student": student_data, "is_edit": True})


def delete_student(request, student_id):
    global student_list

    student_list = [s for s in student_list if s["student_id"]!=student_id]

    return redirect("all_students")


def search_student(request: HttpRequest)->HttpResponse:
    if request.method == "POST":
        s_type = request.POST.get("search_type")
        s_data = request.POST.get("search_data")

        if not all([s_type, s_data]):
            return JsonResponse ({
                "status": "error",
                "message": "All fields Required!"
                
            })
        
        student = None

        if s_type=="id":
            student=next((s for s in student_list if s["student_id"]==s_data), None)

        elif s_type=="email":
            student = next((s for s in student_list if s["student_email"]==s_data), None)

        if(student):
            return JsonResponse({
                "status": "success",
                "message": "Student Found!",
                "student": student
            })  
        else:
            return JsonResponse({
                "status": "error",
                "message": "Student not Found!"
            })      

    return render(request, "student/search_student.html")

def all_names(request:HttpRequest)->HttpResponse:
    return render(request, "student/students_names.html", {"students": student_list})


def student_details(request):
    if request.method == "POST":
        student_id=request.POST.get("student_id")

        student_data= None
        for student in student_list:
            if student["student_id"] == student_id:
                student_data=student
                break

        if student:
            return JsonResponse({
                "status": "success",
                "student": student,
                "message": "Student Found!"
            })
        else:
            return JsonResponse({
                "status": "error",
                "message": "Error!"
            })