import re

from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

User = get_user_model()


def generate_username(email: str) -> str:
    base = re.sub(r"[^a-zA-Z0-9._-]", "", email.split("@")[0])[:140] or "user"
    username = base
    counter = 1
    while User.objects.filter(username=username).exists():
        username = f"{base}{counter}"
        counter += 1
    return username


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "id",
            "email",
            "username",
            "first_name",
            "last_name",
            "bio",
            "job_title",
            "company",
            "location",
            "website",
            "date_joined",
        ]
        read_only_fields = ["id", "email", "username", "date_joined"]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = [
            "email",
            "password",
            "first_name",
            "last_name",
        ]

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

    def create(self, validated_data):
        email = validated_data["email"]
        return User.objects.create_user(
            username=generate_username(email),
            email=email,
            password=validated_data["password"],
            first_name=validated_data.get("first_name", ""),
            last_name=validated_data.get("last_name", ""),
        )


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["email"] = serializers.EmailField()
        self.fields.pop("username", None)

    def validate(self, attrs):
        email = attrs.get("email")
        password = attrs.get("password")

        users = User.objects.filter(email__iexact=email).order_by("id")
        user = users.first()

        if user is None:
            raise serializers.ValidationError(
                {"detail": "No active account found with the given credentials."}
            )

        if users.count() > 1:
            raise serializers.ValidationError(
                {"detail": "Multiple accounts found for this email. Please contact support."}
            )

        attrs["username"] = user.username
        data = super().validate(attrs)
        data["user"] = UserSerializer(user).data
        return data


class PasswordChangeSerializer(serializers.Serializer):
    current_password = serializers.CharField()
    new_password = serializers.CharField(min_length=8)


class NotificationSettingsSerializer(serializers.Serializer):
    email_digest = serializers.BooleanField(required=False)
    mentions = serializers.BooleanField(required=False)
    assignments = serializers.BooleanField(required=False)
    weekly_report = serializers.BooleanField(required=False)
    product_updates = serializers.BooleanField(required=False)
