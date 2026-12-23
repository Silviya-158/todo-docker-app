# To-Do List Application (Docker Deployment)

A responsive To-Do List web app built with React + Vite, containerized with Docker and served by Nginx.

## Features
- Add, edit, delete tasks
- Mark completed/pending
- Filter by All/Pending/Completed
- Stats: total, completed, pending
- Empty state message
- localStorage persistence
- Empty input validation

## Tech Stack
React.js, Vite, JavaScript, CSS, Nginx, Docker

## Project Structure
```
todo-docker-app/
- public/
- src/
  - components/
  - App.jsx
  - App.css
  - index.css
  - main.jsx
- Dockerfile
- .dockerignore
- nginx.conf
- package.json
- index.html
- README.md
```

## Local Development
```
npm install
npm run dev
```

## Build
```
npm run build
```

## Docker Build
```
docker build -t todo-app:v1 .
```

## Docker Run
```
docker run -d -p 8082:80 --name todo-container todo-app:v1
```

## Docker Hub
```
docker login
docker tag todo-app:v1 silviyadharshini15/todo-app:v1
docker push silviyadharshini15/todo-app:v1
```
