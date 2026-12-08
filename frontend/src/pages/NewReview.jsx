import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import ReviewForm from '../components/ReviewForm';

function NewReview() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSave = async (values) => {
    try {
      setError('');
      setSuccess('');
      setIsSubmitting(true);
      await api.post('/reviews', values);
      setSuccess('Review created successfully.');
      navigate('/');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to create review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-container">
      <h1>Create New Review</h1>
      {error && <div className="page-error" role="alert">{error}</div>}
      {success && <div className="page-success" role="status">{success}</div>}
      <ReviewForm
        onSave={handleSave}
        onCancel={() => navigate('/')}
        isSubmitting={isSubmitting}
      />
    </main>
  );
}

export default NewReview;
