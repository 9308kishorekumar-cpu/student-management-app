# Student Registration & Management App (React)

A responsive student management app built with React and Vite.

## Features
- Registration form with validation (name, email, phone)
- Duplicate email and phone detection
- Student details list with search (name, email, phone)
- Edit and delete students
- Sort by newest, oldest, name A-Z or Z-A
- Data saved in the browser (localStorage), so it survives a refresh
- Responsive for desktop and mobile

## Run locally
Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```
Then open the address shown in the terminal (usually http://localhost:5173).

## Build for production
```bash
npm run build
```
The ready-to-host site is created in the `dist` folder.

## Project structure
```
src/
  main.jsx               app entry point
  App.jsx                main component: state, add/update/delete, search + sort
  App.css                all styles
  components/
    StudentForm.jsx      register / edit form with validation
    SearchBar.jsx        search box and sort dropdown
    StudentList.jsx      list or empty message
    StudentCard.jsx      one student with Edit and Delete buttons
```

## React concepts used
- Components and props (data and functions passed from App to children)
- State with `useState` (students, search term, sort, edit mode, form values)
- `useEffect` to save to localStorage
- `useMemo` to compute the filtered and sorted list
- Controlled inputs and conditional rendering
