from django.db import models

# Create your models here.
from django.conf import settings


class Student(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='student_profile'
    )

    department = models.CharField(max_length=100)
    semester = models.IntegerField()

    def __str__(self):
        return self.user.username
    
class Progress(models.Model):
    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        related_name='progress_records'
    )

    faculty = models.ForeignKey(
        'faculty_panel.Faculty',
        on_delete=models.SET_NULL,
        null=True
    )

    semester = models.IntegerField()
    subject = models.CharField(max_length=100)
    marks = models.IntegerField()
    grade = models.CharField(max_length=5)
    remarks = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student.user.username} - {self.subject}"