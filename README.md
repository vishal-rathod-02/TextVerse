# TextVerse

TextVerse is a modern React.js text utility app for quick text transformations and live statistics.  
The UI is fully redesigned with Tailwind CSS for a cleaner, responsive, and user-friendly experience.

## Features

- Convert text to uppercase and lowercase
- Remove extra spaces
- Copy text to clipboard
- Clear editor in one click
- Live statistics: word count, character count, estimated read time
- Dark/Light mode toggle
- Responsive pages: Home, About, Contact

## Tech Stack

- React.js (Create React App)
- React Router
- Tailwind CSS
- PostCSS + Autoprefixer

## Getting Started

```bash
npm install
npm start
```

## Production Build

```bash
npm run build
```

## Project Structure

```text
src/
  components/
    Navbar.js
    Alert.js
    Textform.js
    About.js
    Contact.js
  App.js
  index.css
```

## Publish to GitHub

1. Initialize git (if not already):
  ```bash
   git init
  ```
2. Stage and commit:
  ```bash
   git add .
   git commit -m "Redesign UI with Tailwind CSS and improve UX"
  ```
3. Create a GitHub repository and push:
  ```bash
   git remote add origin <your-repo-url>
   git branch -M main
   git push -u origin main
  ```

## License

MIT