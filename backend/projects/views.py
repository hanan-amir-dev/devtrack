from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Project, Task
from .serializers import ProjectListSerializer, ProjectSerializer, TaskSerializer


class ProjectViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Project.objects.filter(owner=self.request.user)

    def get_serializer_class(self):
        if self.action == "list":
            return ProjectListSerializer
        return ProjectSerializer

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Task.objects.filter(project__owner=self.request.user)

    def perform_create(self, serializer):
        project = serializer.validated_data["project"]

        if project.owner != self.request.user:
            raise PermissionError("You do not own this project.")

        serializer.save()

class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user

        total_projects = Project.objects.filter(
            owner=user
        ).count()

        completed_projects = Project.objects.filter(
            owner=user,
            status="COMPLETED"
        ).count()

        in_progress_projects = Project.objects.filter(
            owner=user,
            status="IN_PROGRESS"
        ).count()

        total_tasks = Task.objects.filter(
            project__owner=user
        ).count()

        completed_tasks = Task.objects.filter(
            project__owner=user,
            status="COMPLETED"
        ).count()

        projects = Project.objects.filter(owner=user)

        if total_projects > 0:
            overall_progress = sum(
                project.progress for project in projects
            ) // total_projects
        else:
            overall_progress = 0

        return Response({
            "total_projects": total_projects,
            "completed_projects": completed_projects,
            "in_progress_projects": in_progress_projects,
            "total_tasks": total_tasks,
            "completed_tasks": completed_tasks,
            "overall_progress": overall_progress,
            "stats": [
                {
                    "key": "projects",
                    "label": "Active Projects",
                    "value": str(in_progress_projects),
                    "change": 0,
                },
                {
                    "key": "completed",
                    "label": "Completed Tasks",
                    "value": str(completed_tasks),
                    "change": 0,
                },
                {
                    "key": "tasks",
                    "label": "Total Tasks",
                    "value": str(total_tasks),
                    "change": 0,
                },
                {
                    "key": "progress",
                    "label": "Overall Progress",
                    "value": f"{overall_progress}%",
                    "change": 0,
                },
            ],
        })