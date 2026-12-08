import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ReviewsList from './pages/ReviewsList';
import NewReview from './pages/NewReview';
import EditReview from './pages/EditReview';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ReviewsList />} />
        <Route path="/new" element={<NewReview />} />
        <Route path="/:id" element={<EditReview />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
