# Employee Management

A responsive front-end backoffice web application for managing employee data, built with **Angular 22**.

## Table of Contents

* [Tech Stack & Environment](#tech-stack--environment)
* [Getting Started](#getting-started)
  * [Prerequisites](#prerequisites)
  * [Installation](#installation)
  * [Running the Application](#running-the-application)
  * [Building for Production](#building-for-production)
* [Available Scripts](#available-scripts)

## Tech Stack & Environment

Ensure your local development environment meets the following specifications before running the application:

| Component | Version / Details |
| :--- | :--- |
| **Framework** | Angular `^22.3.0` |
| **Angular CLI** | `^22.3.0` |
| **Language** | TypeScript `~6.0.2` |
| **Reactive Extensions** | RxJS `~7.8.0` |
| **Node.js** | v22.22.3+, v24.15.0+, or v26.0.0+ |
| **Package Manager** | `npm@11.12.1` (npm v10.x+) |
| **Testing** | Vitest `^5.0.0` & jsdom `^31.0.0` |
| **Code Formatting** | Prettier `^3.8.1` |
| **Styling** | CSS / SCSS |
| **Supported Browsers** | Google Chrome, Microsoft Edge, Mozilla Firefox, Safari (latest versions) |

## Getting Started

### Prerequisites

Make sure **Node.js**, **npm**, and **Angular CLI** are installed on your machine. You can verify them by running:

```bash
node -v
npm -v
ng version
```

If Angular CLI is not installed globally, you can install it via:

```bash
npm install -g @angular/cli@^22.3.0
```

### Installation

1. Clone this repository to your local machine:

   ```bash
   git clone <your-repository-url>
   cd fe-employee-management
   ```

2. Install all required npm packages:

   ```bash
   npm install
   ```

### Running the Application

Start the local development server:

```bash
npm start
```

Or using Angular CLI directly:

```bash
ng serve
```

Once compiled, open your browser and navigate to:

```text
http://localhost:4200/
```

The application will automatically reload if you modify any source files.

### Building for Production

To compile the application for production into the `dist/` directory:

```bash
npm run build
```

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Starts the development server on `http://localhost:4200/` (`ng serve`) |
| `npm run build` | Builds the application into the `dist/` folder (`ng build`) |
| `npm run watch` | Builds the application in watch mode using development configuration |
| `npm test` | Runs unit tests via Karma and Jasmine (`ng test`) |