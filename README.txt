# 🚀 AI Project Manager

An AI-powered Full Stack Project Management application that generates software project estimations, timelines, team size, modules, and development plans using Large Language Models (LLMs).

---

## 🌐 Live Demo

**Frontend:** https://ai-project-manager-nu.vercel.app

**Backend:** https://ai-project-manager-backend-4clk.onrender.com

---

## 📌 Features

* User Registration & Login (JWT Authentication)
* Secure Password Hashing
* AI-Based Project Estimation
* Generate Project Timeline
* Team Size Estimation
* Module Breakdown
* Technology Recommendations
* Save Project History
* View Previous Estimations
* Responsive UI
* Cloud Deployment

---

## 🛠 Tech Stack

### Frontend

* React.js
* Bootstrap 5
* Axios
* React Router DOM

### Backend

* FastAPI
* Python
* Psycopg2
* JWT Authentication
* Bcrypt Password Hashing

### Database

* PostgreSQL (Supabase)

### AI

* Groq API
* Llama 3
* Prompt Engineering

### Deployment

* Vercel (Frontend)
* Render (Backend)

---

# 📂 Project Structure

## Frontend

```
frontend/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── css/
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── package.json
└── vite.config.js
```

## Backend

```
backend/
│
├── ai/
├── utils/
├── routes/
├── models/
├── main.py
├── requirements.txt
└── .gitignore
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/rashvanth-p/ai-project-manager.git
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Backend

```bash
cd backend

pip install -r requirements.txt

uvicorn main:app --reload
```

---

# 🔐 Environment Variables

Create a `.env` file inside the backend folder.

```env
DB_HOST=your_database_host
DB_NAME=postgres
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_PORT=5432

GROQ_API_KEY=your_groq_api_key
```

---


---

# 🚀 Future Improvements

* AI Chat Assistant
* PDF Report Export
* Email Notifications
* Team Collaboration
* Project Progress Tracking
* Voice Input
* File Upload Support
* Dark Mode

---

# 👨‍💻 Author

**Rashvanth P**

GitHub:
https://github.com/rashvanth-p

LinkedIn:
https://www.linkedin.com/in/your-linkedin-profile

---

# 📄 License

This project is licensed under the MIT License.
