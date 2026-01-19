import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import MindMap from './components/MindMap';
import GlossaryList from './components/GlossaryList';

export default function App() {
  const [terms, setTerms] = useState([]);

  useEffect(() => {
    // Загрузка данных с нашего Python API
    axios.get('http://localhost:8000/terms/')
      .then(res => setTerms(res.data))
      .catch(err => console.error("Ошибка загрузки:", err));
  }, []);

  return (
    <BrowserRouter>
      <nav style={{ padding: '15px', background: '#2c3e50', color: 'white', display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Mind Map (Граф)</Link>
        <Link to="/list" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Глоссарий (Список)</Link>
      </nav>

      <Routes>
        <Route path="/" element={<MindMap terms={terms} />} />
        <Route path="/list" element={<GlossaryList terms={terms} />} />
      </Routes>
    </BrowserRouter>
  );
}