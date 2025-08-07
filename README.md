# T3 Tic Tac Toe

A simple, modern Tic Tac Toe web app built with React, TypeScript, Vite, and Tailwind CSS.

## Purpose

This project is intended for practice and demonstration of how Docker can be used to containerize and deploy a modern web application. The app itself is a classic Tic Tac Toe game, but the main focus is on learning and showcasing Docker workflows.

## Features
- Play Tic Tac Toe in your browser
- Built with React, TypeScript, Vite, and Tailwind CSS
- Production-ready Docker image using multi-stage builds
- Serves static files with Nginx for optimal performance

## Running with Docker

You can run this app directly using Docker, without needing to install Node.js, npm, or any dependencies locally.

### 1. Pull the Docker image

```sh
docker pull amsepi42/t3-tictactoe:latest
```

### 2. Run the container

```sh
docker run -d -p 8080:80 --name t3-tictactoe amsepi42/t3-tictactoe:latest
```

- The app will be available at [http://localhost:8080](http://localhost:8080)
- Port 8080 on your machine maps to port 80 in the container (served by Nginx)

### 3. Stop and remove the container

```sh
docker stop t3-tictactoe && docker rm t3-tictactoe
```

## Building the Image Yourself

If you want to build the image locally (optional):

```sh
git clone https://github.com/amsepi42/t3-tictactoe.git
cd tictactoe
docker build -t amsepi42/t3-tictactoe:latest .
```

## Project Structure
- `src/` - React app source code
- `Dockerfile` - Multi-stage build for production
- `nginx.conf` - Nginx config for serving the app

## License
MIT