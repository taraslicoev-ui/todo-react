# Todo React

Task manager built with React: create, search and manage tasks, with a separate page for each task.

🔗 Live demo: https://taraslicoev-ui.github.io/todo-react/

![Screenshot](./screenshot.png)

## Tech stack
- React 19, Vite
- SCSS Modules
- Context API + useReducer
- Custom hooks
- JSON Server (local API), localStorage (demo version)
- Feature-Sliced Design architecture

## Features
- Add, delete and complete tasks; delete all tasks at once
- Search with case-insensitive match highlighting
- Task statistics
- Separate task page with dynamic routes (routing without third-party libraries)
- Form validation: the Add button is disabled for an empty field, error message for spaces only
- Add and delete animations
- Performance optimization with memo and useCallback

## Getting started
```bash
npm i
npm run server   # start JSON Server on port 3001
npm run dev      # start the app
```