# 🚀 Cognifyz Technologies - Front-End Development Internship Program

> **"Where Data Meets Intelligence"**  
> Complete implementation of all 4 Levels and 8 Tasks for the Front-End Development Internship.

---

## 📌 Project Overview

This repository contains the complete, production-ready codebase for the **Cognifyz Front-End Development Internship Program**. All tasks have been designed, coded, and tested according to the official curriculum guidelines.

| Level | Level Name | Tasks Included | Status |
| :--- | :--- | :--- | :--- |
| **Level 1** | Beginner | **Task 1:** Basic HTML Page<br>**Task 2:** Styling with Inline CSS | ✅ Completed |
| **Level 2** | Intermediate | **Task 3:** Responsive Web Design<br>**Task 4:** Interactive Button | ✅ Completed |
| **Level 3** | Advanced | **Task 5:** API Integration (Fetch API)<br>**Task 6:** Form Styling & Validation | ✅ Completed |
| **Level 4** | Expert | **Task 7:** Component-Based Styling (Bootstrap 5)<br>**Task 8:** CSS Preprocessing (Sass/SCSS) | ✅ Completed |

---

## 🗂️ Project Directory Structure

```text
e:\cognify\
├── index.html                     <-- Master Portfolio Dashboard (Launchpad for all tasks)
├── README.md                      <-- Complete documentation & LinkedIn guidelines
│
├── Level-1/                       <-- LEVEL 1: BEGINNER
│   ├── Task-1/
│   │   ├── index.html             <-- Task 1: Basic HTML Page
│   │   └── cognifyz-banner.svg    <-- Front-end diagram illustration
│   └── Task-2/
│       └── index.html             <-- Task 2: Styling with Inline CSS
│
├── Level-2/                       <-- LEVEL 2: INTERMEDIATE
│   ├── Task-3/
│   │   ├── index.html             <-- Task 3: Responsive Design
│   │   └── styles.css             <-- Media Queries & responsive layout
│   └── Task-4/
│       ├── index.html             <-- Task 4: Interactive Button
│       ├── styles.css             <-- Styles & animations
│       └── script.js              <-- DOM manipulation & color switcher
│
├── Level-3/                       <-- LEVEL 3: ADVANCED
│   ├── Task-5/
│   │   ├── index.html             <-- Task 5: API Integration
│   │   ├── styles.css             <-- Card grid & UI styling
│   │   └── script.js              <-- fetch() JSONPlaceholder, live search, error handling
│   └── Task-6/
│       ├── index.html             <-- Task 6: Form Styling & Validation
│       ├── styles.css             <-- Clean form styling & status indicators
│       └── script.js              <-- Regex checks, password strength meter, validation
│
└── Level-4/                       <-- LEVEL 4: EXPERT
    ├── Task-7/
    │   ├── index.html             <-- Task 7: Bootstrap 5 component architecture
    │   └── styles.css             <-- Custom component overrides & themes
    └── Task-8/
        ├── index.html             <-- Task 8: Sass implementation preview
        ├── styles.scss            <-- Sass source: variables, nesting, mixins, loops
        ├── styles.css             <-- Compiled CSS output
        └── package.json           <-- Sass build scripts
```

---

## 📋 Task Details & Implementation Highlights

### Level 1: Beginner
* **Task 1: Basic HTML Page**
  - Semantic HTML5 structure (`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`, `<header>`, `<main>`, `<section>`, `<footer>`).
  - Headings hierarchy (`<h1>` to `<h3>`), descriptive paragraphs, lists, and an embedded vector diagram (`cognifyz-banner.svg`).
* **Task 2: Styling with Inline CSS**
  - Inline `style="..."` attributes demonstrating CSS fundamental properties: `font-size`, `color`, `background-color`, `padding`, `margin`, `border-radius`, and `box-shadow`.
  - Structured typography showcases, styled cards, and action buttons.

### Level 2: Intermediate
* **Task 3: Responsive Web Design**
  - Separate CSS file (`styles.css`) utilizing CSS Media Queries (`@media (max-width: 992px)`, `@media (max-width: 768px)`, `@media (max-width: 480px)`).
  - Modern CSS Grid and Flexbox adapting between 3 columns (Desktop), 2 columns (Tablet), and 1 column (Mobile).
  - Live viewport indicator showing the active screen resolution mode.
* **Task 4: Interactive Button**
  - JavaScript event listener on button click to dynamically change the document body background color.
  - Generates random hex codes, provides curated theme chips, real-time switch counter, and a "Copy Hex Code" button.

### Level 3: Advanced
* **Task 5: API Integration**
  - Modern asynchronous JavaScript using `async/await` and `fetch()` to retrieve data from the public **JSONPlaceholder** API (`/posts`).
  - Dynamically constructs DOM elements with sanitization to prevent XSS vulnerabilities.
  - Interactive search bar to filter posts live by keyword, selector for post quantity, loading spinner, and offline fallback.
* **Task 6: Form Styling & Client-Side Validation**
  - Visually engaging registration form with Full Name, Email, Phone, Domain track, Password, Confirm Password, and Terms acceptance.
  - Real-time instant validation with inline error messages and green/red border feedback.
  - Live password strength gauge (Weak / Medium / Strong) and show/hide password toggle.
  - Success modal displaying submitted data upon passing all integrity checks.

### Level 4: Expert
* **Task 7: Component-Based Styling (Bootstrap 5)**
  - Responsive navigation bar with mobile toggle menu.
  - 12-column responsive grid with elevated cards.
  - Interactive Bootstrap Modal dialog and testimonials Carousel slider.
  - Collapsible FAQ Accordion component.
  - Custom styles in `styles.css` tailoring Bootstrap components with modern gradients and shadows.
* **Task 8: Introduction to CSS Preprocessing (Sass/SCSS)**
  - Authored in `styles.scss` utilizing:
    - **Variables**: `$primary-color`, `$font-family-base`, `$border-radius-md`.
    - **Mixins**: `@mixin flex-center`, `@mixin card-shadow`, `@mixin respond-to($bp)`.
    - **Nesting**: Parent selector `&`, pseudo-classes `&:hover`, nested BEM elements.
    - **Functions & Loops**: `@each $name, $color in $card-themes` and color darkening.
  - Compiled output generated in `styles.css` and linked to `index.html`.

---

## 💻 How to Run and Test

1. **Open the Master Dashboard**:
   - Double-click `index.html` located in the root `e:\cognify\` folder to open it in Google Chrome, Microsoft Edge, or any modern web browser.
   - Use the interactive buttons to launch and preview any of the 8 tasks directly.
2. **Open Individual Tasks**:
   - Level 1 Task 1: `e:\cognify\Level-1\Task-1\index.html`
   - Level 1 Task 2: `e:\cognify\Level-1\Task-2\index.html`
   - Level 2 Task 3: `e:\cognify\Level-2\Task-3\index.html`
   - Level 2 Task 4: `e:\cognify\Level-2\Task-4\index.html`
   - Level 3 Task 5: `e:\cognify\Level-3\Task-5\index.html`
   - Level 3 Task 6: `e:\cognify\Level-3\Task-6\index.html`
   - Level 4 Task 7: `e:\cognify\Level-4\Task-7\index.html`
   - Level 4 Task 8: `e:\cognify\Level-4\Task-8\index.html`

---

## 📢 LinkedIn Video & Submission Checklist

As instructed by Cognifyz Technologies (Page 3 & 4 of Internship Document):
1. **Record Video**:
   - Open browser, switch through tasks (demonstrate responsive resizing for Task 3, color button clicks for Task 4, API search for Task 5, and form validation for Task 6).
2. **Post on LinkedIn**:
   - Mention and tag **Cognifyz Technologies** (`@cognifyz-Technologies`).
   - Use mandatory hashtags:
     ```text
     #cognifyz #cognifyzTech #cognifyztechnologies #frontenddevelopment #webdevelopment #internship
     ```
3. **Sample LinkedIn Post Caption**:
   ```markdown
   Excited to share that I have successfully completed all 4 Levels (8 Tasks) of the Front-End Development Internship Program at Cognifyz Technologies! 🚀

   Throughout this internship, I built:
   🔹 Level 1: Semantic HTML5 structure & Inline CSS fundamentals.
   🔹 Level 2: Responsive Web Design with Media Queries & Dynamic JavaScript background color changer.
   🔹 Level 3: Asynchronous REST API integration with Fetch API & Full client-side Form Validation with real-time feedback.
   🔹 Level 4: Modular Component-Based architecture with Bootstrap 5 & CSS Preprocessing with Sass (SCSS).

   A huge thank you to Cognifyz Technologies for providing this hands-on, practical learning journey!

   #cognifyz #cognifyzTech #cognifyztechnologies #frontenddevelopment #webdevelopment #internship
   ```

---
*Created for the Cognifyz Technologies Front-End Development Internship Program.*
