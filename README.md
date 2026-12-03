# Nishanth AI - Personal Life Assistant

A functional React Native/Expo mobile application and FastAPI backend for routines, alarms, reminders, office checklists, finances, voice, and AI conversation.

## Structure

- `mobile/` - Expo application with the sage-green glassmorphism UI
- `backend/` - FastAPI REST API and SQLite database
- `design-references/` - Approved UI references
- `docs/` - Design, implementation, API, and test documentation

## Mobile

```powershell
cd mobile
npm install
npx expo start
```

For Android:

```powershell
npx expo run:android
```

For web preview:

```powershell
npx expo start --web
```

## Backend

```powershell
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

API documentation is available at `http://127.0.0.1:8000/docs`.

## Environment

Copy `backend/.env.example` and configure optional AI credentials. Never commit real API keys or secrets.