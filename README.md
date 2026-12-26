# FORMA 3D — Product Viewer Studio

FORMA 3D is a web-based 3D product viewer built with the MERN stack and Three.js. It allows users to upload 3D models, interact with them in real time, customize the viewing environment, and save their viewer settings.

## Live Demo

- **Frontend:** https://forma-3d-beige.vercel.app
- **Backend API:** https://forma-3d-d10t.onrender.com


## Features

- Load and display GLB/GLTF 3D models.
- Upload custom 3D models.
- Rotate, zoom and pan using interactive camera controls.
- Reset the camera to its initial view.
- Customize the 3D viewport background colour.
- Toggle wireframe mode to inspect model geometry.
- Ambient and directional lighting.
- Save viewer settings to MongoDB.
- Restore the previously selected model and viewer settings after refreshing.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| 3D Rendering | Three.js, React Three Fiber, Drei |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| File Upload | Multer |
| Deployment | Vercel, Render |

## Project Structure

```text
Assignment/
├── client/
│   ├── public/
│   │   └── models/
│   └── src/
│       ├── components/
│       │   ├── Model.jsx
│       │   └── Scene.jsx
│       └── App.jsx
├── server/
│   ├── config/
│   │   ├── db.js
│   │   └── multer.js
│   ├── controllers/
│   │   ├── modelController.js
│   │   └── settingsController.js
│   ├── models/
│   │   └── ViewerSettings.js
│   ├── routes/
│   │   ├── modelRoutes.js
│   │   └── settingsRoutes.js
│   ├── uploads/
│   └── server.js
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB connection string

### 1. Clone the repository

```bash
git clone https://github.com/Dnamanish/forma-3d.git
cd forma-3d
```

### 2. Setup the backend

```bash
cd server
npm install
```

Start the backend using the development script in `server/package.json`:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```


## Settings Persistence

Viewer settings are stored in MongoDB and include:

- Background colour
- Wireframe mode
- Selected model URL
- Selected model file name

When the application starts, it retrieves the saved settings and restores the viewer state.

## Deployment

- Frontend hosted on Vercel.
- Backend hosted on Render.
- MongoDB Atlas used for database hosting.


## Notes

- GLB/GLTF uploads are limited to 50 MB.
- Uploaded models are stored in the backend's configured upload directory.
- Persistent disk or external object storage is recommended for production deployments so uploaded files survive server restarts.
- Large 3D models may take longer to upload and render depending on their geometry, textures and file size.

## Author

Developed as a 3D Product Viewer Web Application project using React, Node.js, MongoDB and Three.js.
