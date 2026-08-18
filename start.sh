#!/usr/bin/env bash
set -e

cd teskobackend
python manage.py migrate --noinput
python manage.py collectstatic --noinput
exec gunicorn teskobackend.wsgi:application --bind 0.0.0.0:${PORT:-8080} --workers 2 --timeout 120
