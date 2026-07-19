import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import AmandemenWaktu from './pages/AmandemenWaktu.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/amandemen-waktu" element={<AmandemenWaktu />} />
    </Routes>
  );
}
