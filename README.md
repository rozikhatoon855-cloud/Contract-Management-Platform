# Contract Management Platform

This project is a frontend-only Contract Management Platform built using React.  
It allows users to create reusable contract blueprints, generate contracts from those blueprints, manage contract statuses, and view all created contracts in a dashboard.

The application is designed to be simple, clean, and easy to understand, while still demonstrating proper component structure, state management, and UI organization.

---

## 🚀 Features

- Create contract blueprints with configurable fields  
  (Text, Date, Checkbox, Signature)
- Generate contracts from saved blueprints
- Manage contract lifecycle with multiple statuses
- Automatically lock or revoke contracts based on status
- View all saved contracts in a centralized dashboard
- Clean, full-screen, responsive UI
- Beginner-friendly and easy-to-run setup

---

## 🛠️ Tech Stack

- **React (Create React App)**
- **JavaScript (ES6)**
- **CSS (Custom styling, no UI framework)**
- **npm** for dependency management

---

## 📦 Setup Instructions

Follow these steps to run the project on your local system:

### 1️ Clone the repository
```bash
git clone <repository-url>

### 2 Navigate into the project folder
    cd contract-management-platform

### 3 Install dependencies
    npm install

### 4 Start the application
    npm start

###Architecture and Design Decisions

- The application uses component-based architecture to keep the UI modular and reusable.

- All core application state (blueprints, contracts, navigation) is managed in App.js using React’s useState hook.

- Pages are separated into individual components to improve readability and maintainability.

- Reusable UI components like buttons, cards, and status badges help maintain consistent styling across the application.

- No external UI libraries were used to keep the project lightweight and easy to understand.

###Assumptions and Limitations

- This is a frontend-only demo application with no backend integration.

- All data is stored in memory, so refreshing the page will reset the data.

- Authentication, authorization, and persistence are out of scope.

- The application is intended for demonstration and learning purposes only.

- Error handling and validations are kept minimal for simplicity.


