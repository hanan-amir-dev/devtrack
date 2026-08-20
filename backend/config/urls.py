from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView

from accounts.views import (
    EmailTokenObtainPairView,
    MeView,
    NotificationSettingsView,
    PasswordChangeView,
    RegisterView,
)
from projects.views import DashboardStatsView, ProjectViewSet, TaskViewSet

router = DefaultRouter()
router.register("projects", ProjectViewSet, basename="project")
router.register("tasks", TaskViewSet, basename="task")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include(router.urls)),
    path("api/auth/register", RegisterView.as_view(), name="register_no_slash"),
    path("api/auth/register/", RegisterView.as_view(), name="register"),
    path("api/auth/login", EmailTokenObtainPairView.as_view(), name="token_obtain_pair_no_slash"),
    path("api/auth/login/", EmailTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/auth/token/refresh", TokenRefreshView.as_view(), name="token_refresh_no_slash"),
    path("api/auth/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/auth/me", MeView.as_view(), name="me_no_slash"),
    path("api/auth/me/", MeView.as_view(), name="me"),
    path("api/auth/password/change", PasswordChangeView.as_view(), name="password_change_no_slash"),
    path("api/auth/password/change/", PasswordChangeView.as_view(), name="password_change"),
    path("api/auth/me/settings", NotificationSettingsView.as_view(), name="notification_settings_no_slash"),
    path("api/auth/me/settings/", NotificationSettingsView.as_view(), name="notification_settings"),
    path("api/dashboard/stats", DashboardStatsView.as_view(), name="dashboard-stats-no-slash"),
    path("api/dashboard/stats/", DashboardStatsView.as_view(), name="dashboard-stats"),
]
