# AI Mind Map

This is a mind mapping tool that uses AI to help you create, connect, and visualize your ideas.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- Create and delete nodes
- Connect nodes to build relationships
- Customize node colors
- Pan and zoom the canvas

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Zustand](https://zustand-demo.pmnd.rs/) - State management
- [Jest](https://jestjs.io/) & [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) - Testing

## Development

This project follows the Test-Driven Development (TDD) approach.

### Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Lints the codebase.
- `npm run test`: Runs the tests.

## Change Log

### 2025-08-18

- Centered the root node in the window.
- Displayed connecting lines between nodes.
- Fixed a bug where new nodes would overlap with existing nodes.