# Academic-Engagement

Academic-Engagement is a lightweight student performance dashboard for exploring sample learner activity in one place. Users can register or log in in the current browser session, select a student, review weekly session-duration trends, and browse academic and co-curricular highlights.

**Live Demo:** [Live Demo](https://sudhar318.github.io/Academic-Engagement/)

## Key Features

- Simple registration, login, and logout flow.
- Student selector with sample profiles for five learners.
- Interactive Chart.js line chart showing session duration across four weeks.
- Per-student academic performance and co-curricular activity summaries.
- Responsive chart rendering with no build step or package installation.

## Tech Stack

- HTML5 for the dashboard and authentication views.
- CSS3 for layout and styling.
- Vanilla JavaScript for the interface behavior and sample data.
- Chart.js, loaded from jsDelivr, for data visualization.

## Local Installation and Setup

This is a static front-end project. It has no server-side component, package manager, or build step.

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/Sudhar318/Academic-Engagement.git
   cd Academic-Engagement
   ```

2. Open `index.html` in a modern web browser. Alternatively, serve the directory with any static file server and open the local URL it provides.
3. Register an account in the page, log in, and select a student from the sidebar.

An internet connection is required to load Chart.js from jsDelivr.

## Demo Data and Authentication

Student records are hard-coded sample data. Accounts are stored only in JavaScript memory and are cleared when the page is reloaded; this demo does not provide persistent accounts, secure authentication, or a backend. Do not enter real credentials or sensitive student information.