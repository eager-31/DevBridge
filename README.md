# DevBridge

DevBridge is a full-stack developer networking platform built to connect developers, students, and tech professionals worldwide. Inspired by professional networking platforms like LinkedIn but designed specifically for the developer community, DevBridge helps users build professional profiles, share technical knowledge, discover job opportunities, and grow their careers.

The goal of DevBridge is to create a space where developers can network, collaborate, showcase their skills, and stay updated with the latest opportunities in the tech industry.

---

## Key Features

- **User Authentication** – Secure signup and login using JWT authentication
- **Developer Profiles** – Create and manage personalized developer profiles
- **Technical Blogging** – Share blogs, technical articles, and development experiences
- **Developer Networking** – Connect with developers through follows and requests
- **Job Board** – Explore job opportunities and hiring updates
- **Real-Time Chat** – Communicate instantly with other developers
- **Notifications** – Receive updates for requests, jobs, and blog interactions
- **Advanced Search & Filters** – Find developers, blogs, and jobs efficiently
- **Admin Dashboard** – Manage users, content, and job listings
- **AI Resume Analyzer (Upcoming)** – Smart resume analysis and improvement suggestions

---

## Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- Redux Toolkit / Context API

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT (JSON Web Token)

## Deployment

DevBridge is containerized using Docker and Docker Compose for consistent and scalable deployment.

### Dockerized Architecture

- Frontend runs inside a Docker container using React + Vite
- Backend runs inside a separate Docker container using Node.js + Express
- MongoDB Atlas is used as the cloud database
- Docker Compose is used to orchestrate multi-container services

---

## Run Locally with Docker

### Clone the Repository

```bash
git clone https://github.com/yourgithubprofile/DevBridge.git
cd DevBridge
```

---

### Create Environment Variables

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=your_mongodb_atlas_url
JWT_SECRET=your_secret_key
PORT=5000
```

---

## Build and Run Containers

```bash
docker compose up --build
```

---

## Access the Application

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

---

## Stop Containers

```bash
docker compose down
```

---

## Production Deployment

### Frontend Deployment

- Docker + Nginx

### Backend Deployment

- Docker VPS Deployment

### Database
- MongoDB Atlas

---

## Docker Features Used

- Multi-container architecture
- Docker Compose orchestration
- Environment variable management
- Isolated development environment
- Production-ready containerization

---

## Future Improvements

### Frontend Deployment
- Vercel
- Netlify

### Backend Deployment
-  Render
- Railway

- CI/CD with GitHub Actions
- Kubernetes deployment
- Nginx reverse proxy
- Multi-stage Docker builds
- Redis caching

## Project Objective

DevBridge was built to solve a common problem faced by students and developers — the lack of a dedicated platform focused only on developer growth.

Unlike general social platforms, DevBridge focuses on:

- professional developer networking
- career growth
- technical blogging
- peer learning
- job discovery
- skill showcasing

This project also demonstrates full-stack development skills including authentication, API development, database management, deployment, and scalable UI design.

---

## Installation Guide

## Prerequisites

Make sure you have installed:

- Node.js
- MongoDB Atlas Account
- Git
- VS Code (Recommended)

---

## Clone the Repository

```bash
git clone https://github.com/yourgithubprofile/DevBridge.git
cd DevBridge