from rest_framework import serializers
from .models import Faculty
from core.serializers import UserSerializer


class FacultySerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Faculty
        fields = [
            'id',
            'user',
            'department',
        ]