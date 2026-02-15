from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from core.models import User
from core.permissions import IsAdminUserRole
from faculty_panel.models import Faculty
from student_panel.models import Student
from faculty_panel.serializers import FacultySerializer
from student_panel.serializers import StudentSerializer

class FacultyListCreateView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUserRole]

    def get(self, request):
        faculties = Faculty.objects.select_related('user').all()
        serializer = FacultySerializer(faculties, many=True)
        return Response(serializer.data)

    def post(self, request):
        data = request.data

        user = User.objects.create_user(
            username=data.get('username'),
            password=data.get('password'),
            first_name=data.get('first_name', ''),
            last_name=data.get('last_name', ''),
            email=data.get('email', ''),
            role='faculty'
        )

        faculty = Faculty.objects.create(
            user=user,
            department=data.get('department')
        )

        serializer = FacultySerializer(faculty)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
class StudentListCreateView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUserRole]

    def get(self, request):
        students = Student.objects.select_related('user').all()
        serializer = StudentSerializer(students, many=True)
        return Response(serializer.data)

    def post(self, request):
        data = request.data

        user = User.objects.create_user(
            username=data.get('username'),
            password=data.get('password'),
            first_name=data.get('first_name', ''),
            last_name=data.get('last_name', ''),
            email=data.get('email', ''),
            role='student'
        )

        student = Student.objects.create(
            user=user,
            department=data.get('department'),
            semester=data.get('semester')
        )

        serializer = StudentSerializer(student)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
class FacultyCountView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUserRole]

    def get(self, request):
        return Response({"count": Faculty.objects.count()})


class StudentCountView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUserRole]

    def get(self, request):
        return Response({"count": Student.objects.count()})
