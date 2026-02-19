# 🎬 Netflix Clone Frontend

A production-quality Netflix-style web application frontend built with vanilla HTML, CSS, and JavaScript. This project simulates key Netflix features including user authentication, dynamic movie browsing, and searching using the OMDB API.

## 🚀 Features

### 🔐 Authentication
- **Sign Up**: Create an account with validation (Email format, password matching).
- **Login**: Secure login using stored credentials.
- **Session Management**: Simulates user sessions using `LocalStorage`.
- **Route Protection**: Redirects unauthorized users to the login page and logged-in users to the home page.

### 🎥 Movie Browsing (Home Page)
- **Hero Banner**: Displays a featured movie with a large background, title, and description.
- **Dynamic Rows**: Horizontally scrollable lists for "Trending", "Action", "Comedy", and "Drama" categories.
- **Movie Data**: All movie information (posters, titles, plots) is fetched in real-time from the OMDB API.
- **Hover Effects**: Smooth scale animations on movie posters.

### 🔍 Search & Details
- **Live Search**: Search for any movie or TV show using the search bar.
- **Modal Details**: Click on any movie poster to open a modal with detailed information (Plot, Genre, Runtime, IMDB Rating).

---

## 🛠️ Technology Stack

- **HTML5**: Semantic structure.
- **CSS3**: Custom styling with Flexbox, Grid, and CSS Variables for the Netflix aesthetic (Dark mode, Red accents).
- **JavaScript (ES6+)**: Logic for authentication, API fetching, DOM manipulation, and state management.
- **OMDB API**: External movie data source.
- **LocalStorage**: Client-side data persistence for users and sessions.

---

## 📂 Project Structure

```
/netflix
├── index.html          # Landing page
├── login.html          # Login page
├── signup.html         # Sign up page
├── home.html           # Main application dashboard
├── css/
│   └── style.css       # Global styles and responsive design
├── js/
│   ├── auth.js         # Authentication logic (User & Session management)
│   └── app.js          # Core application logic (API fetch, UI render)
└── images/             # Asset directory
```

---

## ⚡ How to Run

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    ```
2.  **Open the project**:
    Navigate to the project folder and open `index.html` in your browser.
    
    *Recommendation*: Use a local development server (like VS Code's "Live Server" extension) to avoid potential browser security restrictions related to `file://` protocol fetch requests.

3.  **Explore**:
    - Click "Get Started" to sign up.
    - Login with your new credentials.
    - Browse and search for movies!

---

## 🔑 API Configuration

This project uses the [OMDB API](http://www.omdbapi.com/).
- **Base URL**: `https://www.omdbapi.com/`
- **Key**: Configured in `js/app.js`.

---

## 📱 Responsiveness

The application is fully responsive and adapts to various screen sizes, ensuring a seamless experience on mobile, tablet, and desktop devices.
