from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from core.permissions import IsAdminUserRole
from faculty_panel.models import Faculty
from student_panel.models import Student, Progress
from student_panel.serializers import StudentSerializer, ProgressSerializer

def get_faculty_profile(user):
    try:
        return user.faculty_profile
    except Faculty.DoesNotExist:
        return None

class MyStudentsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        faculty = get_faculty_profile(request.user)
        if not faculty:
            return Response(
                {"error": "Faculty profile not found"},
                status=status.HTTP_403_FORBIDDEN
            )

        students = Student.objects.select_related('user').all()
        serializer = StudentSerializer(students, many=True)
        return Response(serializer.data)

class MyStudentsCountView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        faculty = get_faculty_profile(request.user)
        if not faculty:
            return Response(
                {"error": "Faculty profile not found"},
                status=status.HTTP_403_FORBIDDEN
            )

        count = Student.objects.count()
        return Response({"count": count})

class StudentProgressView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, student_id):
        faculty = get_faculty_profile(request.user)
        if not faculty:
            return Response(
                {"error": "Faculty profile not found"},
                status=status.HTTP_403_FORBIDDEN
            )

        progress = Progress.objects.filter(student_id=student_id)
        serializer = ProgressSerializer(progress, many=True)
        return Response(serializer.data)

    def post(self, request, student_id):
        faculty = get_faculty_profile(request.user)
        if not faculty:
            return Response(
                {"error": "Faculty profile not found"},
                status=status.HTTP_403_FORBIDDEN
            )

        student = Student.objects.get(id=student_id)

        serializer = ProgressSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(
                student=student,
                faculty=faculty
            )
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)