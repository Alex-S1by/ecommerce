# Stage 1: Build React Frontend
FROM node:20-alpine AS frontend-builder
WORKDIR /app/teskofrontend
COPY teskofrontend/package*.json ./
RUN npm install --legacy-peer-deps
COPY teskofrontend/ ./
RUN npm run build

# Stage 2: Python Backend Runtime
FROM python:3.12-slim
WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV PORT=8080

# Install dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

COPY teskobackend/requirements.txt /app/teskobackend/
RUN pip install --no-cache-dir -r /app/teskobackend/requirements.txt

# Copy Backend and Built Frontend
COPY teskobackend/ /app/teskobackend/
COPY --from=frontend-builder /app/teskofrontend/build /app/teskofrontend/build

WORKDIR /app/teskobackend

# Run collectstatic
RUN python manage.py collectstatic --noinput

# Run migrations and start server
EXPOSE 8080

CMD ["sh", "-c", "python manage.py migrate --noinput && gunicorn teskobackend.wsgi:application --bind 0.0.0.0:${PORT:-8080} --workers 2 --timeout 120"]
