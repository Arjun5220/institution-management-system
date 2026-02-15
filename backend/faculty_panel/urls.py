from django.urls import path
from .views import (
    MyStudentsView,
    MyStudentsCountView,
    StudentProgressView,
)

urlpatterns = [
    # Faculty dashboard
    path("students/", MyStudentsView.as_view(), name="my-students"),
    path("students/count/", MyStudentsCountView.as_view(), name="my-students-count"),

    # Student progress (view + update)
    path(
        "student/<int:student_id>/progress/",
        StudentProgressView.as_view(),
        name="student-progress",
    ),
]