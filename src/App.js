import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CompanyPage from './pages/CompanyPage';
import TeenPage from './pages/TeenPage';

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<CompanyPage />} />
                <Route path="/teen" element={<TeenPage />} />
            </Routes>
            <Footer />
        </Router>
    );
}

export default App;