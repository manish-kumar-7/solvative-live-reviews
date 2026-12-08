import React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import ReviewForm from '../components/ReviewForm';

function EditReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchReview = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await api.get(`/reviews/${id}`);
        if (isMounted) {
          setReview(response.data);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.response?.data?.message || 'Unable to load review.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchReview();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSave = async (values) => {
    try {
      setError('');
      setIsSubmitting(true);
      await api.put(`/reviews/${id}`, values);
      navigate('/');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this review?')) {
      return;
    }

    try {
      setError('');
      setIsSubmitting(true);
      await api.delete(`/reviews/${id}`);
      navigate('/');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <main className="page-container"><p className="status-message">Loading review...</p></main>;
  }

  if (!review) {
    return (
      <main className="page-container">
        <h1>Edit Review</h1>
        {error && <div className="page-error" role="alert">{error}</div>}
        <button type="button" className="button button-secondary" onClick={() => navigate('/')}>
          Back to Reviews
        </button>
      </main>
    );
  }

  return (
    <main className="page-container">
      <h1>Edit Review</h1>
      {error && <div className="page-error" role="alert">{error}</div>}
      <ReviewForm
        initialValues={{ title: review.title, content: review.content }}
        onSave={handleSave}
        onCancel={() => navigate('/')}
        onDelete={handleDelete}
        submitLabel="Save Changes"
        isSubmitting={isSubmitting}
      />
    </main>
  );
}

export default EditReview;
