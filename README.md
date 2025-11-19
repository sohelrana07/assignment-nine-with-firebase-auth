<img src="https://i.ibb.co.com/7dQCwYwM/Screenshot-2025-11-19-162055.png" 
     alt="Screenshot" 
     width="100%" 
     height="750px" 
     style="object-fit: cover;">

# 🧸 ToyVerse — Modern Kids Toy Store

A vibrant online platform that showcases local toy stores, helping families browse, explore, and purchase toys conveniently.

---

## Table of Contents

- [About the Project](#about-the-project)
- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Dependencies](#dependencies)
- [Installation️ & Setup](#installation--setup)
- [Folder Structure](#folder-structure)
- [Contributions](#contributions)
- [How to Contribute](#how-to-contribute)
- [License](#license)
- [Contact](#contact)

---

## About the Project

ToyVerse is designed to bring local toy stores online, making it easier for customers to find and purchase toys while helping store owners grow their business. It provides a seamless, responsive experience for browsing, viewing toy details, and engaging with sellers.

---

## Project Overview

The main goal of ToyVerse is to create an interactive, single-page application where users can:

- Browse toys from local sellers
- View detailed information about each toy
- Register, log in, and manage their profile
- Try toys via a form submission
- Access protected routes (Profile, Toy Details) with authentication

**Key Metrics / Highlights:**

- Responsive UI (desktop, tablet, mobile)
- Firebase authentication (email/password + Google)
- Dynamic toy listing from JSON
- Private routes with persistent session

---

## Key Features

- User Registration and Login (Email + Google)
- Password Reset / Forgot Password functionality
- Private Routes for protected content
- Context API for state management
- Toy Details page with Try Now form
- Profile Edit (update name & photo)
- Interactive Sliders (Swiper)
- Responsive design with Tailwind CSS and DaisyUI
- Error and Success notifications using React Toastify

---

## Tech Stack

**Frontend:** React.js (Vite), Tailwind CSS, DaisyUI  
**Backend/Auth:** Firebase Authentication  
**Routing & State Management:** React Router, Context API  
**Tools / Libraries:** Swiper Slider, React Icons, React Toastify, React Spinner

---

## Dependencies

```

json

{
  "react": "^18.x",
  "react-router-dom": "^6.x",
  "firebase": "^12.x",
  "tailwindcss": "^3.x",
  "daisyui": "^2.x",
  "react-icons": "^4.x",
  "react-toastify": "^9.x",
  "swiper": "^10.x",
  "react-spinner": "^1.x"
}

```

## Installation and Setup

1. Clone the repository

```
git clone https://github.com/sohelrana07/toyVerse-firebase-9.git
cd toyVerse-firebase
npm install

```

2. Create .env file in root directory:

```
apiKey: import.meta.env.VITE_apiKey,
authDomain: import.meta.env.VITE_authDomain,
projectId: import.meta.env.VITE_projectId,
storageBucket: import.meta.env.VITE_storageBucket,
messagingSenderId: import.meta.env.VITE_messagingSenderId,
appId: import.meta.env.VITE_appId,

```

## Run the project

```
npm run dev

```

## 🗂️ Folder Structure

```

toyverse-client/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── contexts/
│   ├── hooks/
│   ├── assets/
│   └── utils/
├── public/
└── package.json


```

## 🔒 Authentication

### Login Page

- Email / Password + Google login
- Redirect to intended route on success
- Inline toast notifications for errors
- Loading state on submit

### Register Page

- Name, Email, Photo URL, Password
- Password validation:
  - 1 uppercase, 1 lowercase, 1 special character, min 6 chars
- Inline error messages
- Redirect to intended route on success
- Loading state on submit


## Contact

**Live URL:** https://toyverse-store.web.app
**Email:** mdsohelrana20047@gmail.com

```
