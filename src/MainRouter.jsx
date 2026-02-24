// src/MainRouter.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import AboutMe from './AboutMe.jsx';

function MainRouter() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/about-me" element={<AboutMe />} />
            </Routes>
        </Router>
    );
}

export default MainRouter;