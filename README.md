# EduTrack: A Fully Responsive React & SCSS Web Application

This project is a meticulously crafted responsive web application for a fictional platform, **EduTrack**. It was built as a comprehensive technical demonstration to showcase modern frontend development practices, including a robust React component architecture, client-side routing, a structured SCSS methodology, and dynamic content loading.

The primary objective is to demonstrate a clean, maintainable, and scalable frontend that provides a seamless user experience across all screen sizes, from mobile phones to large desktop monitors.

---

### Desktop View

| Sidebar Open | Sidebar Collapsed |
| :---: | :---: |
| ![Desktop View with Sidebar Open](https://github.com/tanishka84/edutrack-responsive-scss/blob/main/src/assets/desktop-view-sidebar-open.png?raw=true) | ![Desktop View with Sidebar Collapsed](https://github.com/tanishka84/edutrack-responsive-scss/blob/main/src/assets/desktop-view-sidebar-collasped.png?raw=true) |

### Mobile View

| Sidebar Open | Sidebar Collapsed |
| :---: | :---: |
| ![Mobile View with Sidebar Open](https://github.com/tanishka84/edutrack-responsive-scss/blob/main/src/assets/mobile-view-sidebar-open.png?raw=true) | ![Mobile View with Sidebar Collapsed](https://github.com/tanishka84/edutrack-responsive-scss/blob/main/src/assets/mobile-view-sidebar-collasped.png?raw=true) |

---

## Key Features

* **Fully Responsive Design**: The layout fluidly adapts to any screen size using a modern CSS Grid with `auto-fit`.
* **Collapsible Sidebar**: A functional sidebar that collapses to an icon-bar on desktop and can be toggled on all screen sizes, providing an optimal user experience.
* **Client-Side Routing**: A complete Single Page Application (SPA) experience built with `react-router-dom`, allowing for instant navigation between Dashboard, Courses, and Students pages without a full page reload.
* **Dynamic Content Loading**: All content is loaded dynamically from a central `src/data/content.json` file, making content management easy and centralized.
* **Modern SCSS Architecture**: Professionally structured SCSS using the new `@use` module system, variables, mixins, and component-specific stylesheets for a maintainable and powerful styling solution.
* **Interactive Elements**: The application includes interactive and animated elements like sliders with navigation, styled buttons with hover effects, and animated progress bars to create a more dynamic feel.

## Tech Stack

* **Frontend**: React.js (v18+)
* **Build Tool**: Vite
* **Routing**: React Router DOM (v6)
* **Styling**: SCSS (Sass) with the modern `@use` module system
* **Icons**: React Feather
* **Carousel**: React Slick

## Project Structure

The project follows a logical and scalable folder structure that separates concerns effectively.

```
/public
  /images         # Static image assets referenced in the JSON file
/src
  /components     # Reusable UI components (Header, Sidebar)
  /containers     # The six main content blocks (Container 1-6)
  /data           # Contains the central content.json file
  /pages           # Page-level components for routing (Dashboard, Courses, Students)
  /styles         # Global SCSS files (_variables, _mixins, main.scss)
  App.jsx         # Main application component (orchestrator)
  main.jsx        # Application entry point
  ```

  ---


## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

* Node.js (v16 or higher)
* npm (or yarn)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/tanishka84/edutrack-responsive-scss.git
    cd edutrack-responsive-scss
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Add image assets:**
    Create the `/public/images/` directory and add your own images. Ensure the filenames match those referenced in `src/data/content.json`.

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Core Concepts Implemented

This project serves as a practical example of several key modern frontend concepts:

* **State Management with Hooks**: The sidebar's open/closed state is managed in the top-level `App` component using the `useState` hook. This state is passed down as props to child components (`Sidebar`, `Header`, `App.scss` via a class) to create a reactive UI.

* **Component-Based Architecture**: The UI is broken down into logical, reusable pieces:
    * **Page Components (`/pages`):** High-level components that define the layout for a specific route (e.g., `Dashboard.jsx`).
    * **Container Components (`/containers`):** Major content blocks with a specific purpose, as defined by the project requirements.
    * **UI Components (`/components`):** General-purpose, reusable components like `Header` and `Sidebar` that are used across multiple pages.

* **Client-Side Routing**: `react-router-dom` is used to handle navigation.
    * `<BrowserRouter>` wraps the application in `main.jsx`.
    * `<Routes>` and `<Route>` are used in `App.jsx` to map URL paths to their corresponding page components.
    * The `<Link>` component is used in the `Sidebar` to provide instant, client-side navigation without reloading the page.

* **Fluid Responsive Grid**: Instead of relying on multiple, rigid media queries for the main layout, the dashboard uses `grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));`. This single line of CSS creates a robust, fluid grid that automatically adjusts the number of columns based on the available screen space.