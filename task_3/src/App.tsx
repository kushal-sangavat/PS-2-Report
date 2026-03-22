import Login from './pages/login'
import Home from './pages/home'
import Profile from './components/profile'
import Welcome from './components/welcome'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Quotes from './components/quotes'
import Gallery from './components/gallery'
import { useState, useEffect } from "react";
console.log("app.tsx");


function App() {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "green";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/home" element={<Home theme={theme} setTheme={setTheme} />}>
        <Route index element={<Welcome />} />
        <Route path="profile" element={<Profile />} />
        <Route path="welcome" element={<Welcome />} />
        <Route path="quotes" element={<Quotes theme={theme}/>} />
        <Route path="gallery" element={<Gallery theme={theme}/>} />
      </Route>
    </Routes >
  )
}

export default App
