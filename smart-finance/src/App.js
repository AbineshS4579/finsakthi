import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import VoiceAssistant from './components/VoiceAssistant';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import Learning from './pages/Learning';
import CreditScore from './pages/CreditScore';
import LoanChecker from './pages/LoanChecker';
import GoalPlanner from './pages/GoalPlanner';
import SchemeRecommender from './pages/SchemeRecommender';
import SmartRecommender from './pages/SmartRecommender';
import Chatbot from './pages/Chatbot';
import EmiCalculator from './pages/EmiCalculator';
import './App.css';

function App() {
  const [userProfile, setUserProfile] = useState(null);
  const P = ({ el }) => userProfile ? el : <Navigate to="/" />;
  return (
    <Router>
      <div className="app-container">
        {userProfile && <Navbar />}
        <main className="main-content">
          <Routes>
            <Route path="/"                  element={userProfile ? <Navigate to="/dashboard" /> : <Profile setUserProfile={setUserProfile} />} />
            <Route path="/dashboard"         element={<P el={<Dashboard profile={userProfile} />} />} />
            <Route path="/learning"          element={<P el={<Learning />} />} />
            <Route path="/credit-score"      element={<P el={<CreditScore />} />} />
            <Route path="/loan-checker"      element={<P el={<LoanChecker />} />} />
            <Route path="/emi-calculator"    element={<P el={<EmiCalculator />} />} />
            <Route path="/goal-planner"      element={<P el={<GoalPlanner />} />} />
            <Route path="/schemes"           element={<P el={<SchemeRecommender profile={userProfile} />} />} />
            <Route path="/smart-recommender" element={<P el={<SmartRecommender profile={userProfile} />} />} />
            <Route path="/chatbot"           element={<P el={<Chatbot />} />} />
          </Routes>
        </main>
        {userProfile && <VoiceAssistant />}
      </div>
    </Router>
  );
}
export default App;
