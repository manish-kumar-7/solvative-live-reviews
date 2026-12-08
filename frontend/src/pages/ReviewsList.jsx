import React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import socket from '../services/socket';
import ReviewTable from '../components/ReviewTable';

function ReviewsList() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await api.get('/reviews');
        if (isMounted) {
          setReviews(response.data);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.response?.data?.message || 'Unable to load reviews.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchReviews();

    const handleCreated = (review) => {
      setReviews((current) => {
        if (current.some((item) => String(item._id) === String(review._id))) {
          return current;
        }
        return [review, ...current];
      });
    };

    const handleUpdated = (review) => {
      setReviews((current) =>
        current.some((item) => String(item._id) === String(review._id))
          ? current.map((item) => (String(item._id) === String(review._id) ? review : item))
          : current
      );
    };

    const handleDeleted = (payload) => {
      setReviews((current) =>
        current.filter((item) => String(item._id) !== String(payload.id))
      );
    };

    socket.on('review_created', handleCreated);
    socket.on('review_updated', handleUpdated);
    socket.on('review_deleted', handleDeleted);

    return () => {
      isMounted = false;
      socket.off('review_created', handleCreated);
      socket.off('review_updated', handleUpdated);
      socket.off('review_deleted', handleDeleted);
    };
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review?')) {
      return;
    }

    try {
      setError('');
      await api.delete(`/reviews/${id}`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete review.');
    }
  };

  const filteredReviews = reviews.filter((review) => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return true;
    }
    return (
      review.title.toLowerCase().includes(query) ||
      review.content.toLowerCase().includes(query)
    );
  });

  return (
    <main className="page-container">
      <div className="page-heading">
        <h1>Live Reviews</h1>
        <button
          type="button"
          className="button button-primary"
          onClick={() => navigate('/new')}
        >
          Create New Review
        </button>
      </div>

      <div className="search-row">
        <label htmlFor="review-search">Search reviews</label>
        <input
          id="review-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by title or content"
        />
      </div>

      {error && <div className="page-error" role="alert">{error}</div>}
      {loading && <p className="status-message">Loading reviews...</p>}
      {!loading && !error && filteredReviews.length === 0 && (
        <p className="status-message">
          {search ? 'No reviews match your search.' : 'No reviews exist yet.'}
        </p>
      )}
      {!loading && filteredReviews.length > 0 && (
        <ReviewTable reviews={filteredReviews} onDelete={handleDelete} />
      )}
    </main>
  );
}

export default ReviewsList;
