from rest_framework import serializers
from .models import Student, Progress
from core.serializers import UserSerializer


class StudentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Student
        fields = [
            'id',
            'user',
            'department',
            'semester',
        ]

class ProgressSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(
        source='student.user.username',
        read_only=True
    )

    faculty_name = serializers.CharField(
        source='faculty.user.username',
        read_only=True
    )

    class Meta:
        model = Progress
        fields = [
            'id',
            'student',
            'student_name',
            'faculty',
            'faculty_name',
            'semester',
            'subject',
            'marks',
            'grade',
            'remarks',
            'created_at',
        ]