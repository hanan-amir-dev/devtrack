from django.utils import timezone
from rest_framework import serializers

from .models import Project, Task

STATUS_TO_FRONTEND = {
    "PLANNING": "active",
    "IN_PROGRESS": "active",
    "COMPLETED": "completed",
    "ON_HOLD": "paused",
}


def format_relative_time(dt):
    if not dt:
        return ""
    delta = timezone.now() - dt
    seconds = int(delta.total_seconds())
    if seconds < 60:
        return "just now"
    if seconds < 3600:
        return f"{seconds // 60}m ago"
    if seconds < 86400:
        return f"{seconds // 3600}h ago"
    if seconds < 604800:
        return f"{seconds // 86400}d ago"
    return dt.strftime("%b %d, %Y")


class ProjectListSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source="pk", read_only=True)
    status = serializers.SerializerMethodField()
    members = serializers.SerializerMethodField()
    updated_at = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            "id",
            "name",
            "description",
            "status",
            "progress",
            "members",
            "updated_at",
        ]

    def get_status(self, obj):
        return STATUS_TO_FRONTEND.get(obj.status, "active")

    def get_members(self, obj):
        return 1

    def get_updated_at(self, obj):
        return format_relative_time(obj.updated_at)


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = "__all__"
        read_only_fields = ["owner", "created_at", "updated_at"]


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = "__all__"
