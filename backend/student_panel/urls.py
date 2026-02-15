from django.urls import path
from .views import (
    StudentProfileView,
    StudentProgressView,
    StudentProgressCountView,
)

urlpatterns = [
    path("profile/", StudentProfileView.as_view(), name="student-profile"),
    path("progress/", StudentProgressView.as_view(), name="student-progress"),
    path("progress/count/", StudentProgressCountView.as_view(), name="progress-count"),
]