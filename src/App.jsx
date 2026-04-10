import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Results from './pages/Results';
import { SymptomProvider } from './context/SymptomContext';

function App() {
    return (
        <SymptomProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/results" element={<Results />} />
                </Routes>
            </BrowserRouter>
        </SymptomProvider>
    );
}

export default App;
