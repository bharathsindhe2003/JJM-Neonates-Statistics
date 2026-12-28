# JJM Statistics Web App

JJM Statistics is a responsive clinical-trial dashboard for the **SVASTHYA** platform. It provides signed-in users with a visual overview of trial progression, participant cohort information, and device-to-reference accuracy for vital-sign measurements.

The application is built with React and Vite, uses Material UI for the interface, Apache ECharts for interactive charts, and Firebase for authentication and dashboard data.

## Features

- Firebase Email/Password authentication
- Remember-me support for the login form
- Trial progression chart, including drill-down to a daily chart
- Cohort size and gestational-age distribution charts
- Accuracy views for:
    - Heart rate (HR)
    - Oxygen saturation (SPO2)
    - Respiratory rate (RR)
    - Systolic blood pressure (SBP)
    - Diastolic blood pressure (DBP)
    - Temperature (TEMP)

## Technology Stack

- React 19
- React Router
- Vite
- Material UI
- Apache ECharts
- Firebase Authentication
- Firebase Realtime Database
- React Toastify
- ESLint

## Project Structure

```text
dist/                        Generated production build
public/                      Public static assets
package.json
package-lock.json
index.html
vite.config.js
.env
src/
  assets/                     Static assets such as the logo
  Components/
    Section1.jsx             Trial progression section
    Section2.jsx             Trial cohort section
    Section3.jsx             Vitals accuracy section
    UI/                      Reusable navigation, headings, tables, charts, and footer
  Pages/
    Dashboard.jsx            Authenticated dashboard page
    Login.jsx                Login page
  Services/
    Dashboard/
      Echarts/               ECharts rendering and chart utilities
      FetchData.js           Firebase data retrieval and chart data preparation
    Firebase/
      config.js              Firebase initialization
    Login/
      Login.js               Firebase login
      Logout.js              Logout handling
  App.jsx                    Application routes
  App.css                    Application styles
  index.css                  Global styles
  main.jsx                   Application entry point
```

## Prerequisites

- Node.js 20 or newer
- npm
- A Firebase project with:
    - Email/Password authentication enabled
    - A Realtime Database containing the dashboard data

## Installation

1. Clone the repository:

    ```bash
    git clone <repository-url>
    cd "JJM Statistics"
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

## Firebase Configuration

Create a `.env` file in the project root and provide the Firebase web app configuration:

```env
VITE_API_KEY=your_firebase_api_key
VITE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_DATABASE_URL=https://your_project-default-rtdb.firebaseio.com
VITE_PROJECT_ID=your_project_id
VITE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_APP_ID=your_firebase_app_id
VITE_MEASUREMENT_ID=your_measurement_id
```

Vite exposes variables prefixed with `VITE_` to browser code. Firebase web configuration values are not server-side secrets, but access to Authentication and Realtime Database must still be restricted through appropriate Firebase security rules.

## Available Scripts

| Command           | Description                                            |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Start the local development server                     |
| `npm run build`   | Create a production build in `dist/`                   |
| `npm run preview` | Preview the production build locally                   |
| `npm run lint`    | Run ESLint across the project                          |
| `npm run deploy`  | Build and deploy the `dist/` directory to GitHub Pages |

## Production Build

```bash
npm run build
npm run preview
```

The generated `dist/` directory can be deployed to a static web host. The current Vite configuration uses the `/JJM-Statistics/` base path for GitHub Pages.

For deployment to a domain root or a host such as GoDaddy, change `base` in `vite.config.js` to `"./"` and rebuild the application.

## GitHub Pages Deployment

The package scripts support deployment with `gh-pages`:

```bash
npm run deploy
```

Before deploying:

1. Confirm the repository name and Vite `base` path match.
2. Build and verify the application locally.
3. Enable GitHub Pages in the repository settings if required.

## Version Control

### Version 0.1.0

Feature:

1. Base Version.

### Version 0.1.1

Feature:

1. Made the web application dynamic.
2. Combined the Vitals Accuracy and Clinical Trial Progress charts.
3. Updated the Error Histogram for Temperature.
4. Updated the Error Distribution chart grouping to match the Vital Distribution chart groups.
5. Respiratory Rate (RR):
    - All available data are used for the Vital Distribution and Clinical Trial Progress charts.
    - Data from 24-05-2026 onward are used for the remaining five charts and the table.

### Version 0.1.2

Feature:

1. Made the Daily Data Points chart visible by default.
2. By default the last week data will be displayed in Daily Data Points chart.
