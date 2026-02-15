from django.urls import path
from .views import (
    FacultyListCreateView,
    StudentListCreateView,
    FacultyCountView,
    StudentCountView,
)

urlpatterns = [
    # Faculties
    path("faculties/", FacultyListCreateView.as_view(), name="faculty-list-create"),
    path("faculties/count/", FacultyCountView.as_view(), name="faculty-count"),

    # Students
    path("students/", StudentListCreateView.as_view(), name="student-list-create"),
    path("students/count/", StudentCountView.as_view(), name="student-count"),
]
