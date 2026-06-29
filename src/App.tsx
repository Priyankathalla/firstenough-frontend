import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import DirectExpenses from './pages/DirectExpenses';
import DirectExpensesForm from './pages/DirectExpensesForm';
import Edit_PO from './pages/Edit_PO';
// import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/Dashboard" replace />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Direct-expenses" element={<DirectExpenses />} />
        <Route path="/Direct-expenses-form" element={<DirectExpensesForm />} />
        <Route path="/Edit_PO" element={<Edit_PO />} />
      </Routes>
    </Router>
  );
}

export default App;
