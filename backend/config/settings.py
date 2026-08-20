"""
Django settings for config project.
"""

from pathlib import Path
from datetime import timedelta
from urllib.parse import urlsplit

from decouple import Csv, config

BASE_DIR = Path(__file__).resolve().parent.parent


def _merge_env_values(env_value: str | None, defaults: list[str]) -> list[str]:
    values = []
    if env_value:
        values.extend(part.strip() for part in env_value.split(",") if part.strip())
    merged = [*values, *defaults]
    return list(dict.fromkeys(merged))


def _normalize_allowed_host(value: str) -> str:
    if not value:
        return ""
    candidate = value.strip().strip("/")
    if "//" in candidate:
        parsed = urlsplit(candidate if "://" in candidate else f"//{candidate}")
        host = parsed.hostname or ""
        return host.strip()
    return candidate.split("/")[0].strip()


def _normalize_origin(value: str) -> str:
    if not value:
        return ""
    candidate = value.strip().strip("/")
    if not candidate:
        return ""
    if "://" not in candidate:
        return ""
    parsed = urlsplit(candidate)
    if parsed.scheme not in {"http", "https"}:
        return ""
    host = parsed.netloc.split(":")[0] if parsed.netloc else ""
    if not host:
        return ""
    return f"{parsed.scheme}://{host}:{parsed.port}" if parsed.port and parsed.netloc.count(":") > 1 else f"{parsed.scheme}://{parsed.netloc}"


SECRET_KEY = config("SECRET_KEY")
DEBUG = config("DEBUG", default=False, cast=bool)

DEFAULT_ALLOWED_HOSTS = [
    "localhost",
    "127.0.0.1",
    "devtrack-production-d333.up.railway.app",
]
ALLOWED_HOSTS = [
    _normalize_allowed_host(host)
    for host in _merge_env_values(config("ALLOWED_HOSTS", default="", cast=str), DEFAULT_ALLOWED_HOSTS)
    if _normalize_allowed_host(host)
]
ALLOWED_HOSTS = list(dict.fromkeys(ALLOWED_HOSTS))

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",
    "corsheaders",
    "accounts",
    "projects",
]

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ],
}

SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=30),
    "REFRESH_TOKEN_LIFETIME": timedelta(days=7),
    "ROTATE_REFRESH_TOKENS": False,
}

AUTH_USER_MODEL = "accounts.User"

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": config("DB_NAME", default="devtrack"),
        "USER": config("DB_USER", default="postgres"),
        "PASSWORD": config("DB_PASSWORD"),
        "HOST": config("DB_HOST", default="localhost"),
        "PORT": config("DB_PORT", default="5432"),
    }
}

DEFAULT_CORS_ORIGINS = [
    "https://frontend-d35nacul6-hanan-dev.vercel.app",
    "https://devtrack78.vercel.app",
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
]
CORS_ALLOWED_ORIGINS = [
    _normalize_origin(origin)
    for origin in _merge_env_values(config("CORS_ALLOWED_ORIGINS", default="", cast=str), DEFAULT_CORS_ORIGINS)
    if _normalize_origin(origin)
]
CORS_ALLOWED_ORIGINS = list(dict.fromkeys(CORS_ALLOWED_ORIGINS))
# JWT auth uses Authorization headers, so credentials are not required here.
CORS_ALLOW_CREDENTIALS = False

DEFAULT_CSRF_ORIGINS = [
    "https://frontend-d35nacul6-hanan-dev.vercel.app",
    "https://devtrack78.vercel.app",
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
]
CSRF_TRUSTED_ORIGINS = [
    _normalize_origin(origin)
    for origin in _merge_env_values(config("CSRF_TRUSTED_ORIGINS", default="", cast=str), DEFAULT_CSRF_ORIGINS)
    if _normalize_origin(origin)
]
CSRF_TRUSTED_ORIGINS = list(dict.fromkeys(CSRF_TRUSTED_ORIGINS))

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

STATIC_URL = "static/"
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
