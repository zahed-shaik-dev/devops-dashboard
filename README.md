# 🚀 DevOps Dashboard (FastAPI + Docker)

A containerized backend service built with **FastAPI**, designed to expose system metrics and serve as a foundation for a full DevOps monitoring dashboard.

---

## 📌 Overview

This project demonstrates:

* Building a REST API using FastAPI
* Containerizing applications with Docker
* Managing services using Docker Compose
* Debugging real-world DevOps issues (ports, networking, imports, YAML, etc.)

---

## ⚙️ Tech Stack

* **Backend:** FastAPI (Python)
* **Containerization:** Docker, Docker Compose
* **System Metrics:** psutil
* **Server:** Uvicorn

---

## 📁 Project Structure

```
devops-dashboard/
│
├── backend/
│   ├── main.py
│   ├── system.py
│   └── __init__.py
│
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── .gitignore
└── README.md
```

---

## 🚀 Features

* ✅ FastAPI backend API
* ✅ Dockerized application
* ✅ System metrics endpoint (CPU, Memory)
* ✅ Interactive API documentation (Swagger UI)
* ✅ Ready for DevOps extensions (CI/CD, monitoring, frontend)

---

## ▶️ Run Locally (Without Docker)

### 1. Install dependencies

```bash
pip install -r requirements.txt
```

### 2. Start server

```bash
uvicorn backend.main:app --reload --port 8001
```

### 3. Open in browser

* API: http://127.0.0.1:8001
* Docs: http://127.0.0.1:8001/docs

---

## 🐳 Run with Docker

### 1. Build and start containers

```bash
docker compose up --build
```

### 2. Access application

* API Docs: http://localhost:8001/docs

---

## 🔍 API Endpoints

| Method | Endpoint                     | Description    |
| ------ | ---------------------------- | -------------- |
| GET    | `/`                          | Health check   |
| GET    | `/docs`                      | Swagger UI     |
| GET    | `/system` *(if implemented)* | System metrics |

---

## 🧠 Key Learnings

* Debugging Docker container issues
* Handling Python module imports in containers
* Fixing YAML configuration errors
* Resolving port conflicts in local environments
* Understanding container networking

---

## 🔮 Future Improvements

* 🔹 Add React frontend dashboard
* 🔹 Integrate Prometheus & Grafana
* 🔹 Add PostgreSQL database
* 🔹 Implement authentication (JWT)
* 🔹 CI/CD with GitHub Actions
* 🔹 Deploy to AWS / Azure

---

## 🤝 Contributing

Contributions are welcome. Feel free to fork and improve the project.

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

**Zahed Hussain**
Aspiring DevOps Engineer 🚀
