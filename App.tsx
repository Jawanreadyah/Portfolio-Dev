
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import DesignAnalysisPage from './components/DesignAnalysisPage';
import CollaborativeCursors from './components/CollaborativeCursors';

export default function App() {
  return (
    <Router>
      <CollaborativeCursors />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analysis/:id" element={<DesignAnalysisPage />} />
      </Routes>
    </Router>
  );
}
