# CMS Dashboard – React + Vite

A modern and responsive CMS Dashboard built using **React.js** and **Vite**, designed for managing and navigating multiple dashboard sections efficiently. This project follows a component-based architecture with clean UI and smooth routing, making it suitable for admin panels and CMS-driven applications.

🌐 **Live Demo**  
https://cms-dashborad.vercel.app

---

## 🚀 Features

- 📊 Interactive CMS Dashboard layout
- 🧱 Modular box-based navigation system
- ⚡ Fast performance using Vite
- 🔁 Client-side routing with React Router
- 📱 Fully responsive design
- 🎨 Separate CSS for clean styling
- 🌍 Deployed on Vercel with SPA routing support

---

## 🛠️ Tech Stack

- **React.js**
- **Vite**
- **JavaScript (ES6+)**
- **HTML5**
- **CSS3**
- **React Router DOM**
- **Vercel (Deployment)**

---

## 📁 Project Structure

DreamModular/
│── public/
│── src/
│ ├── assets/
│ ├── App.jsx
│ ├── main.jsx
│ ├── DashBoard.jsx
│ ├── Box1.jsx
│ ├── Box2.jsx
│ ├── ...
│ └── Box16.jsx
│
│── index.html
│── package.json
│── vite.config.js
│── vercel.json
│── .gitignore

yaml
Copy code

---

## 🔀 Routing Setup

This project uses **React Router** with SPA routing enabled for Vercel using `vercel.json`:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
This ensures all routes are handled by React without 404 errors on refresh or direct URL access.

📦 Installation & Setup
bash
Copy code
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
npm install
npm run dev
🏗️ Build for Production
bash
Copy code
npm run build
🌐 Deployment
This project is deployed on Vercel with the following settings:

Framework: Vite

Build Command: npm run build

Output Directory: dist

📌 Use Cases
CMS Admin Dashboard

Business Admin Panel

Website Management System

Internal Tools Dashboard

🔮 Future Enhancements
Authentication (Admin / User roles)

API integration for dynamic data

Chart & analytics integration

Role-based route protection

🤝 Contributing
Contributions, issues, and feature requests are welcome.

⭐ Support
If you like this project, please give it a ⭐ on GitHub!
