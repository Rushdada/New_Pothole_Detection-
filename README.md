# AI-Powered Live Pothole Detection & Road Monitoring System

A full-stack, production-oriented road monitoring platform built with **YOLO11n**, **FastAPI**, **PostgreSQL**, **SQLAlchemy + Alembic**, **React.js**, **Tailwind CSS**, **Recharts**, and **Leaflet / OpenStreetMap**.

## Implemented Modules

- **Authentication & RBAC**: Argon2 password hashing, JWT tokens (`Remember Me`), email verification, forgot/reset password, and backend-enforced `admin` / `user` role checks.
- **Dashboards**: Role-scoped User & Admin dashboards with live PostgreSQL statistics, Recharts visualizations, user management, detection record management, audit activity logs, and system settings.
- **Individual Image Detection (`/detect/image`)**: Drag-and-drop JPG/JPEG/PNG inference via YOLO11n, side-by-side original & annotated views, severity classification (`High`/`Medium`/`Low`), processing latency, and annotated image download.
- **Video Detection (`/detect/video`)**: Frame-by-frame MP4/AVI/MOV processing with IoU/centroid pothole tracking (`PotholeTracker`) to eliminate duplicate records across consecutive frames, live progress polling, and annotated MP4 export.
- **Live Camera & Real GPS (`/detect/live`)**: Webcam/mobile camera inference with real-time bounding-box overlay, live browser geolocation (or optional NMEA serial GPS via `GPS_SERIAL_PORT`), and explicit GPS-unavailable warnings without fabricated coordinates.
- **Interactive Map & History (`/map`, `/history`)**: Leaflet + OpenStreetMap markers colored by severity, popups with snapshots and telemetry, severity/date/location search filters, and authenticated media downloads.
- **Dataset Management & Versioned Models (`/admin/datasets`)**: Admin-only ZIP & single-image YOLO dataset upload, `images/{train,val,test}` + `labels/{train,val,test}` + `data.yaml` validation without auto-retraining, plus a separate manual version-controlled training & activation module.
- **Analytics, Reports & Notifications (`/analytics`, `/notifications`)**: Trend charts, CSV & ReportLab PDF report exports, deduplicated alerts, and admin announcements.

## Directory Structure

```text
new_pothole/
├── frontend/               # React + Vite + Tailwind CSS + Leaflet + Recharts
├── backend/
│   ├── app/
│   │   ├── ai/             # YOLO11n detector, video tracker & severity classifier
│   │   ├── middleware/     # JWT & RBAC dependencies
│   │   ├── models/         # 11 SQLAlchemy ORM tables
│   │   ├── routes/         # FastAPI REST endpoints
│   │   ├── schemas/        # Pydantic v2 validation schemas
│   │   ├── services/       # Aggregations, datasets, GPS, notifications, activity
│   │   └── storage/        # Path-traversal & upload-size guards
│   ├── migrations/         # Alembic PostgreSQL migrations
│   └── tests/              # Pytest verification suite
├── datasets/               # Extracted versioned YOLO datasets
├── model_weights/          # Place your trained YOLO11n weights here (e.g. best.pt)
├── uploads/                # Uploaded images & videos
├── processed/              # Annotated images, videos & reports
├── alembic.ini
├── docker-compose.yml
├── requirements.txt
└── .env.example
```

## Placing Your Trained YOLO11n Model

Copy your trained YOLO11n weights file (for example `best.pt`) to:

```text
model_weights/best.pt
```

Or update `MODEL_WEIGHTS_PATH` in `.env` (or register & activate a model version in **Dataset Management -> Optional Model Training & Version Control**).

## Local Development Setup

### 1. Environment Configuration
```powershell
copy .env.example .env
```
Update `DATABASE_URL` and replace `JWT_SECRET_KEY` with a strong random secret before production use.

### 2. Backend & PostgreSQL
```powershell
python -m venv .venv --system-site-packages
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Apply all 11 PostgreSQL tables via Alembic
alembic upgrade head

# Create an initial Admin account
python -m backend.app.utils.seed_admin --email admin@roadguard.com --password ChangeMe123!

# Start FastAPI backend
uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Frontend (Requires Node.js 18+)
```powershell
cd frontend
npm install
npm run dev
```

### 4. Docker Compose Deployment
```powershell
docker compose up --build
```

## Database Backup & Restore (PostgreSQL)

Create a compressed backup:
```powershell
pg_dump -U postgres -h localhost -F c -b -v -f pothole_monitoring_backup.dump pothole_monitoring
```

Restore from backup:
```powershell
pg_restore -U postgres -h localhost -d pothole_monitoring -c -v pothole_monitoring_backup.dump
```

## Running Tests

```powershell
.venv\Scripts\python.exe -m pytest backend\tests -v
```
