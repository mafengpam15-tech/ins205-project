# INS205 Project - Web Application & Containerization

A lightweight, containerized web application built to demonstrate frontend web development and modern DevOps deployment practices.

---

## Project Overview

This project satisfies the requirements for the INS205 assignment. The application is a simple **Task Manager / To-Do List** that runs inside an Nginx web server container.

### Core Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript
- **Web Server:** Nginx (Alpine Linux)
- **Containerization:** Docker
- **Version Control & Hosting:** Git, GitHub, and DockerHub

---

## How to Run (Using DockerHub)

You can run this application locally without needing the source code by pulling the public image directly from DockerHub.

1. **Pull and run the container:**

```bash
docker run -d -p 8080:80 [YOUR-DOCKERHUB-USERNAME]/[YOUR-IMAGE-NAME]:latest
```
