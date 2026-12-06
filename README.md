# TXON_01
A responsive personal portfolio website built with HTML, CSS, JavaScript, Node.js, and Express.js as part of the TXON Full Stack Development Internship – Task 01.
# TXON Internship – Task 01
## Personal Portfolio Website

A responsive and modern personal portfolio website developed as part of the **TXON Full Stack Development Internship Program**.

This project demonstrates my understanding of frontend web development, JavaScript functionality, and backend development using Node.js and Express.js.

---

## 📌 Project Overview

The Personal Portfolio Website is designed to introduce me as a software developer, showcase my technical skills, provide information about my background, and allow visitors to contact me through a message form.

The project combines a clean, user-friendly frontend with a simple Express.js backend to handle contact form submissions.

## 🎯 Objectives

- Build a professional personal portfolio website.
- Create a responsive layout using HTML5 and CSS3.
- Apply Flexbox for structured and flexible page layouts.
- Use JavaScript to add interactive functionality.
- Develop a backend server using Node.js and Express.js.
- Implement a contact message endpoint.
- Practice Git and GitHub project management.

## ✨ Features

- **Home Section:** Introduces the developer.
- **About Me:** Provides personal and professional background information.
- **Skills Section:** Highlights technical skills and technologies.
- **Contact Form:** Allows visitors to submit messages.
- **Responsive Design:** Supports different screen sizes.
- **Backend Integration:** Processes contact form submissions through Express.js.
- **REST API:** Provides a dedicated endpoint for receiving messages.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| Flexbox | Layout management |
| JavaScript | Interactive functionality |
| Node.js | Backend runtime environment |
| Express.js | Backend server and API |

## 📁 Project Structure

```text
TXON_01/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/DawitObsa/TXON_01.git
```

### 2. Navigate to the Project Directory

```bash
cd TXON_01
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
npm start
```

If the `start` script has not yet been added to `package.json`, you can run:

```bash
node server.js
```

### 5. Open the Website

Visit the following address in your browser:

```text
http://localhost:3000
```

## 🔗 Backend API

The project includes an Express.js endpoint for receiving contact messages.

### Contact Message Endpoint

**HTTP Method:** `POST`

**Endpoint:**

```text
/send-message
```

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I would like to know more about your work."
}
```

**Expected Response:**

```text
Message Received!
```

The backend receives the submitted contact information and responds with the required confirmation message.

## 🧪 Testing

The following functionality should be verified before submission:

- Website loads successfully.
- Navigation links work correctly.
- Layout adapts to different screen sizes.
- Contact form accepts valid information.
- Contact form sends data to the backend.
- `POST /send-message` returns the expected response.
- No unexpected errors appear in the browser console or server terminal.

## 👨‍💻 Developer

**Dawit Obsa Kenea**

Software Engineering Graduate | Full-Stack Developer

- **GitHub:** https://github.com/DawitObsa
- **Portfolio:** https://dawit-portfolio-3qf.pages.dev/
- **LinkedIn:** https://www.linkedin.com/in/dawit-obsa-362453438/
- **Email:** devaobsa@gmail.com

## 🎓 Internship Information

- **Organization:** TXON
- **Program:** Full Stack Development Internship
- **Task:** Level 01 – Task 01
- **Project:** Personal Portfolio Website

## 📜 Acknowledgment

I would like to thank **TXON** for providing this internship opportunity to develop my practical skills, strengthen my full-stack development knowledge, and gain experience working on real-world software development tasks.

---

⭐ **Thank you for visiting my project!**
