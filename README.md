# Shamba Smart (mAgri)

Shamba Smart is a mobile-first Progressive Web App (PWA) that helps farmers access real-time farm intelligence and trade with other farmers.

## Stack
- **Frontend**: React + Tailwind CSS + service worker PWA caching
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT

## MVP Features
- Crop & livestock guide with search and offline cache fallback
- AI disease/pest scanner (image upload placeholder + diagnosis history)
- Real-time weather + advisory + severe weather alert
- Live market dashboard (online commodity feed cached daily)
- Farmer community posts, likes, comments, and trade listing
- Smart farm planner (crop suggestions, yield/profit estimate)
- Notifications (messages, market price updates)
- Offline mode with localStorage + service worker cache

## Run locally
```bash
# backend
cd server
npm install
npm run dev

# frontend
cd ../client
npm install
npm run dev
```

Set environment variables in `server/.env`:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shamba-smart
JWT_SECRET=change_me
```

Frontend API URL (optional):
```bash
# client/.env
VITE_API_URL=http://localhost:5000/api
```
