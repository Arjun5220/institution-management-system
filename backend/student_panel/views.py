from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from student_panel.models import Student, Progress
from student_panel.serializers import StudentSerializer, ProgressSerializer

def get_student_profile(user):
    try:
        return user.student_profile
    except Student.DoesNotExist:
        return None

class StudentProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        student = get_student_profile(request.user)
        if not student:
            return Response(
                {"error": "Student profile not found"},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = StudentSerializer(student)
        return Response(serializer.data)

class StudentProgressView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        student = get_student_profile(request.user)
        if not student:
            return Response(
                {"error": "Student profile not found"},
                status=status.HTTP_403_FORBIDDEN
            )

        progress = Progress.objects.filter(student=student)
        serializer = ProgressSerializer(progress, many=True)
        return Response(serializer.data)

class StudentProgressCountView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        student = get_student_profile(request.user)
        if not student:
            return Response(
                {"error": "Student profile not found"},
                status=status.HTTP_403_FORBIDDEN
            )

        count = Progress.objects.filter(student=student).count()
        return Response({"count": count})
