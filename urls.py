from django.contrib import admin
from django.urls import path, include
from . import views

urlpatterns = [
    path('', views.home, name="home"),
    path('add_student/', views.add_student, name="add_student"),
    path('all_students/', views.all_students, name="all_students"),
    path('edit/<str:student_id>/', views.edit_student, name="edit_student"),
    path('delete/<str:student_id>/', views.delete_student, name="delete_student"),
    path('search_student/', views.search_student, name="search_student"),
    path('all_names/', views.all_names, name="all_names"),
    path('student_details/', views.student_details, name="student_details")

]