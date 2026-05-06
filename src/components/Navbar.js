import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar(props) {
  const isDark = props.mode === 'dark';
  const navBase =
    'rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200';
  const navState = ({ isActive }) =>
    `${navBase} ${
      isActive
        ? isDark
          ? 'bg-sky-500/20 text-sky-300'
          : 'bg-sky-100 text-sky-700'
        : isDark
        ? 'text-slate-200 hover:bg-slate-800 hover:text-white'
        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <nav
      className={`sticky top-0 z-20 border-b ${
        isDark ? 'border-slate-700 bg-slate-900/90' : 'border-slate-200 bg-white/90'
      } backdrop-blur`}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tight">
            {props.title}
          </Link>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Text tools
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <NavLink className={navState} to="/home">
            Home
          </NavLink>
          <NavLink className={navState} to="/about">
            About
          </NavLink>
          <NavLink className={navState} to="/contact">
            Contact
          </NavLink>

          <div className="ml-0 flex items-center gap-3 lg:ml-4">
            <button
              type="button"
              onClick={props.togglemode}
              className={`inline-flex h-7 w-12 items-center rounded-full p-1 transition-colors ${
                isDark ? 'bg-sky-500' : 'bg-slate-300'
              }`}
              aria-label="Toggle dark mode"
            >
              <span
                className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  isDark ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span className="text-sm font-medium">
              {isDark ? 'Dark mode' : 'Light mode'}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
