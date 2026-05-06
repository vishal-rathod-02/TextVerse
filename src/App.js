import './App.css';
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import Alert from './components/Alert';
import About from './components/About';
import Contact from './components/Contact';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1800);
  };

  useEffect(() => {
    document.body.className =
      mode === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900';
  }, [mode]);

  const togglemode = () => {
    if (mode === 'light') {
      setMode('dark');
      showAlert('Dark mode enabled', 'Success');
    } else {
      setMode('light');
      showAlert('Light mode enabled', 'Success');
    }
  };

  return (
    <Router>
      <div className="app-shell">
        <Navbar title="TextVerse" mode={mode} togglemode={togglemode} />
        <Alert alert={alert} mode={mode} />
        <main className="mx-auto w-full max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/about" element={<About mode={mode} />} />
            <Route path="/contact" element={<Contact mode={mode} />} />
            <Route
              path="/home"
              element={
                <Textform
                  heading="Transform your text instantly"
                  mode={mode}
                  showalert={showAlert}
                />
              }
            />
            <Route
              path="*"
              element={
                <div className="rounded-xl border border-dashed border-slate-400/70 p-10 text-center dark:border-slate-500">
                  <h2 className="text-2xl font-semibold">404 - Page Not Found</h2>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
