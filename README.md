# 🚀 Modern Developer Profile Card

A sleek, responsive, and highly interactive Developer Profile Card built using **React.js** and **Tailwind CSS**. This project demonstrates best practices in modern frontend development, specifically focusing on the **Atomic Design Pattern** to create highly reusable and scalable UI components.

## 📸 Project Demo

> **Note to Developer:** Replace the image path below with your actual screenshot!

![Developer Profile Card Demo](./src/assets/Demo.jpg)

---

## ✨ Features

- **Component-Driven Architecture:** Built using the Atomic Design Pattern (splitting UI into micro-components like Avatars, Buttons, and Skill Chips).
- **Interactive UI/UX:** Smooth hover animations, 3D lift effects, and dynamic transitions.
- **Responsive Design:** Completely mobile-friendly and adapts seamlessly to different screen sizes.
- **Dynamic Rendering:** Data is mapped dynamically from a central state/array, making it API-ready.
- **Modern Styling:** Utilizes Tailwind CSS for utility-first styling, gradients, and custom shadows.

## 🛠️ Tech Stack

- **Frontend Framework:** React.js
- **Styling:** Tailwind CSS
- **Icons/Fonts:** (Optional: FontAwesome / Google Fonts)

## 📂 Project Structure

This project follows a clean and scalable directory structure:

```text
src/
├── components/
│   ├── ui/                 # Reusable micro-components (Atoms)
│   │   ├── Avatar.jsx
│   │   ├── Button.jsx
│   │   ├── CoverImage.jsx
│   │   ├── Information.jsx
│   │   ├── Role.jsx
│   │   ├── SkillChip.jsx
│   │   └── SocialLink.jsx
│   │
│   └── Profile/            # Composite components (Organisms)
│       └── ProfileCard.jsx
│
├── App.jsx                 # Main entry point and data mapping
└── index.css               # Global styles & Tailwind configuration