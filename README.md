# 🎓 Student Information Portal

A responsive web application for managing student information, courses, and profiles with a modern, user-friendly interface.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Usage](#usage)
- [Pages Overview](#pages-overview)
- [Key Functions](#key-functions)
- [Customization](#customization)

## ✨ Features

### 🎯 Core Functionality

- **Dashboard**: Overview of student information, GPA tracking, and upcoming assignments
- **Courses Management**: View and manage enrolled courses with grade tracking
- **Profile Management**: Update personal information
- **Responsive Design**: Seamless experience across desktop, tablet, and mobile devices

### 🎨 User Interface

- **Dark/Light Mode Toggle**: User preference persists across sessions
- **Bootstrap 5**: Modern, responsive UI components
- **Semantic HTML5**: Proper structure and accessibility
- **Interactive Cards**: Smooth hover effects and visual feedback

### ⚡ JavaScript Features

- **Form Validation**: Client-side validation for profile form
- **Dynamic Content**: Add/remove assignments and courses on the fly
- **GPA Calculator**: Interactive calculator for grade point average
- **File Upload**: Profile picture upload functionality
- **Modal Windows**: Course grades display in elegant modal dialogs

## 📁 Project Structure
```
student-portal/
│
├── index.html              # Dashboard page
├── courses.html            # Courses management page
├── profile.html            # Student profile page
├── styles.css              # Shared CSS styles
├── script.js               # Shared JavaScript functionality
├── README.md               # Project documentation
└── Doc/
    └── avatarProfile.jpg   # Default profile picture
```

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup and structure |
| **CSS3** | Styling and responsive design |
| **JavaScript ES6+** | Interactive functionality |
| **Bootstrap 5.3.0** | UI framework and components |
| **Bootstrap Icons** | Icon library |
| **localStorage** | User preference persistence |

## 💻 Usage

### Getting Started

1. Open `index.html` in your web browser
2. Navigate between pages using the navigation bar
3. Toggle dark/light mode using the button in the navbar
4. Explore the dashboard, courses, and profile sections

### Key Actions

- **Add Assignment**: Use the form on the dashboard to add new assignments
- **Calculate GPA**: Enter your grades in the GPA calculator
- **View Course Grades**: Click "View Grades" on any course card
- **Update Profile**: Navigate to the profile page to edit your information

## 📄 Pages Overview

### 1. 🏠 Dashboard (`index.html`)

The main hub of the application featuring:

- Student overview with key metrics (GPA, courses, assignments)
- Upcoming assignments with due dates and status
- Quick access to important features
- Announcements section
- Interactive GPA calculator tool

### 2. 📚 Courses (`courses.html`)

Course management interface with:

- Course cards displaying progress and information
- Grade viewing in modal windows
- Dynamic course addition
- Course details (instructor, schedule, credits, progress)

### 3. 👤 Profile (`profile.html`)

Personal information management:

- Editable personal information form
- Profile picture upload with preview
- Real-time form validation with error messages

## 🔧 Key Functions

### Shared Functions (`script.js`)
```javascript
toggleDarkMode()          // Handles dark/light mode switching
saveUserPreference()      // Saves settings to localStorage
```

### Dashboard Functions
```javascript
addAssignment()           // Dynamically adds new assignments
calculateGPA()            // Interactive GPA calculator
```

### Courses Functions
```javascript
showGrades(courseCode)    // Displays grades in modal
addNewCourse()            // Creates new course cards
```

### Profile Functions
```javascript
validateProfileForm()     // Form validation
handleProfilePicture()    // File upload handling
```

## 🎨 Customization

### CSS Custom Properties
```css
:root {
    --primary-color: #3498db;
    --secondary-color: #2c3e50;
    --light-bg: #f8f9fa;
    --dark-bg: #212529;
}
```

### Responsive Design

- Mobile-first approach using Bootstrap grid system
- Custom media queries for fine-tuned responsiveness
- Flexible layouts that adapt to all screen sizes

## 👨‍💻 Author

**Ashen Perera**

- GitHub: [@Ashen-pvt](https://github.com/yourusername)

---
