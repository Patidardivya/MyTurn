# MyTurn – One Token. Zero Standing.

\<p align="center">   \<b>A Smart Digital Queue & Appointment Management System\</b> \</p>

\<p align="center">   \<a href="[https://myturn-frontend.onrender.com/](https://myturn-frontend.onrender.com/)">Live Demo\</a> •   \<a href="[https://github.com/Patidardivya/MyTurn](https://github.com/Patidardivya/MyTurn)">GitHub Repository\</a> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-Frontend-blue?logo=react](https://img.shields.io/badge/React-Frontend-blue?logo=react)" />   \<img src="[https://img.shields.io/badge/Node.js-Backend-green?logo=node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)" />   \<img src="[https://img.shields.io/badge/Express.js-API-black?logo=express](https://img.shields.io/badge/Express.js-API-black?logo=express)" />   \<img src="[https://img.shields.io/badge/PostgreSQL-Database-blue?logo=postgresql](https://img.shields.io/badge/PostgreSQL-Database-blue?logo=postgresql)" />   \<img src="[https://img.shields.io/badge/Socket.IO-Real--Time-black?logo=socket.io](https://img.shields.io/badge/Socket.IO-Real--Time-black?logo=socket.io)" />   \<img src="[https://img.shields.io/badge/Deployed%20on-Render-purple?logo=render](https://img.shields.io/badge/Deployed%20on-Render-purple?logo=render)" /> \</p>

---

## 📌 About The Project

**MyTurn** is a real-time digital queue management platform designed to eliminate long waiting lines and make service experiences smarter, faster, and more convenient.

Traditional queue systems require people to physically stand in line without knowing how long they will have to wait. MyTurn solves this problem by allowing users to join queues remotely, generate digital tokens, track their live queue positions, and view estimated waiting times.

The platform also provides appointment booking and dedicated dashboards for users, service providers, and administrators.

With MyTurn, people can manage their time better while organizations can manage customer flow more efficiently.

**One Token. Zero Standing.**

## 🌐 Live Application

\<p align="center">
&#x20; \<a href="[https://myturn-frontend.onrender.com/](https://myturn-frontend.onrender.com/)">
&#x20;   \<img src="[https://img.shields.io/badge/🚀\_Explore_MyTurn-Live_Demo-brightgreen?style=for-the-badge](https://img.shields.io/badge/🚀_Explore_MyTurn-Live_Demo-brightgreen?style=for-the-badge)" />
&#x20; \</a>
\</p>

**Live URL:** [https://myturn-frontend.onrender.com/](https://myturn-frontend.onrender.com/)

## ✨ Key Features

### 👤 User Dashboard

- User registration and authentication.
- Browse available organizations, branches, and services.
- Join a queue remotely and generate a digital token.
- Track live queue position.
- View the number of people ahead in the queue.
- Check estimated waiting time.
- Book appointments in advance.
- Manage active tokens and appointments.

### 🏢 Service Provider Dashboard

- Manage service queues.
- Monitor waiting customers.
- Manage digital tokens.
- Call the next customer.
- Track queue progress and service activities.
- Manage service operations.

### 🛡️ Administrator Dashboard

- Centralized platform management.
- Manage users and organizations.
- Monitor service activities.
- Access operational dashboards and analytics.

### ⚡ Smart Queue Management

- Real-time queue updates.
- Digital token generation.
- Live queue position tracking.
- Estimated waiting time.
- Smart Arrival experience.
- Reduced physical waiting and unnecessary crowding.

## 🔄 How MyTurn Works

1. **Select a Service:** Users choose an organization, branch, and required service.
2. **Join Queue:** Users generate a digital token without physically standing in line.
3. **Track Your Turn:** Monitor the current queue position and people ahead.
4. **Check Estimated Time:** View the estimated waiting time.
5. **Smart Arrival:** Plan arrival according to queue progress.
6. **Get Served:** Reach the service counter when the turn arrives.

### Join Queue vs Book Appointment

| Join Queue                     | Book Appointment            |
| ------------------------------ | --------------------------- |
| Join an active queue           | Reserve a future time slot  |
| Receive a digital token        | Get an appointment          |
| Track live queue progress      | Manage scheduled visits     |
| Suitable for immediate service | Suitable for planned visits |

## 🛠️ Technology Stack

| Technology   | Purpose                       |
| ------------ | ----------------------------- |
| React.js     | Frontend development          |
| Vite         | Frontend build tool           |
| JavaScript   | Application logic             |
| Tailwind CSS | Styling and responsive design |
| Node.js      | Backend runtime               |
| Express.js   | Backend API development       |
| PostgreSQL   | Relational database           |
| Socket.IO    | Real-time communication       |
| Git & GitHub | Version control               |
| Render       | Application deployment        |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Users] --> B[React Frontend]
    C[Service Providers] --> B
    D[Administrators] --> B

    B --> E[Express.js Backend]
    E --> F[PostgreSQL Database]
    E --> G[Socket.IO]
    G --> B

    E --> H[Queue Management]
    E --> I[Appointment Management]
    E --> J[Authentication]
```

## 📂 Project Structure

```text
MyTurn/
│
├── backend/
│   └── Backend application
│
├── frontend/
│   └── React frontend application
│
├── oldFrontend/
│   └── Previous frontend version
│
├── render.yaml
├── package-lock.json
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run MyTurn locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Patidardivya/MyTurn.git
```

### 2. Navigate to the Project

```bash
cd MyTurn
```

### 3. Setup Backend

```bash
cd backend
npm install
```

Configure your backend environment variables in a `.env` file according to the application's configuration.

Start the backend using the development script defined in its `package.json`.

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd MyTurn/frontend
npm install
```

Configure the frontend API URL and other required environment variables according to the frontend configuration.

Start the frontend:

```bash
npm run dev
```

### 5. Open the Application

Open the local URL displayed by Vite in your browser.

**Note:** The exact scripts and environment variable names depend on the project's `package.json` and configuration files. Configure PostgreSQL and the backend connection before running the complete application.

## 🚀 Deployment

MyTurn is deployed using **Render**.

| Component | Deployment |
| --------- | ---------- |
| Frontend  | Render     |
| Backend   | Render     |
| Database  | PostgreSQL |

**Live Application:** [https://myturn-frontend.onrender.com/](https://myturn-frontend.onrender.com/)

## 🎯 Problem Solved

Traditional queue management systems often create several problems:

- Long physical waiting lines.
- Unnecessary crowding.
- No visibility into queue progress.
- Uncertainty about waiting time.
- Inefficient customer flow management.

**MyTurn provides a digital solution** by making queue management more transparent, accessible, and convenient.

## 🔮 Future Enhancements

- AI-based waiting time prediction.
- QR-code-based check-in.
- Push notifications for upcoming turns.
- Advanced queue analytics.
- Improved multi-branch management.
- Enhanced scalability and performance.

## 👩‍💻 Developer

**Divya Patidar**

B.Tech Computer Science & Engineering

\<p>   \<a href="[https://github.com/Patidardivya](https://github.com/Patidardivya)">GitHub\</a> •   \<a href="[https://linkedin.com/in/divya-patidar-106582320](https://linkedin.com/in/divya-patidar-106582320)">LinkedIn\</a> •   \<a href="[https://leetcode.com/u/patidivya/](https://leetcode.com/u/patidivya/)">LeetCode\</a> \</p>

---

\<p align="center">   If you find this project interesting, don't forget to ⭐ the repository! \</p>

\<p align="center">   \<b>MyTurn – One Token. Zero Standing.\</b> \</p>
