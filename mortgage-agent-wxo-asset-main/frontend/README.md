# Mortgage Guide Frontend

A modern, responsive Next.js frontend designed to provide an interactive experience for exploring mortgage options and home-buying guidance. This application integrates with IBM watsonx Orchestrate to offer conversational support and personalized information. It features a mobile-inspired UI with chat, navigation, and helpful resources for first-time homebuyers.

## Features

- **Interactive Mortgage Guide**: A step-by-step guide to the home buying process.
- **Affordability Calculator**: Estimate how much you can borrow and what your monthly payments might be.
- **Savings Planner**: Get tips on how to save for a deposit.
- **Mortgage in Principle**: Start your mortgage application process.
- **Conversational AI**: Integrated chat assistant powered by IBM watsonx Orchestrate.
- **Draggable Chat Interface**: A movable chat bubble for easy access to the assistant.
- **Responsive Mobile-First Design**: A clean and modern interface designed for mobile devices.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/)
- [Podman](https://podman.io/) (or Docker)

### Installation

1.  Navigate to the `frontend` directory.
2.  Install dependencies:

    ```bash
    npm install
    ```

### Environment Variables

Before running the application, you need to set up your environment variables.

1.  Create a `.env.local` file in the `frontend` directory by copying the example file:

    ```bash
    cp .env.example .env.local
    ```

2.  Open `.env.local` and add the required values for watsonx Orchestrate.

## Usage

### Running the Development Server

To run the application in development mode:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building and Running with Podman

You can also build and run the application using Podman.

1.  Build the container image from the `frontend` directory:

    ```bash
    podman build -t frontend .
    ```

2.  Run the container:

    ```bash
    podman run -d -p 3000:3000 frontend
    ```

The application will be available at [http://localhost:3000](http://localhost:3000).
