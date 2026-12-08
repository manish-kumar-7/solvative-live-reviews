import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/reviewTable.css';

const formatDate = (value) => {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value));
};

function ReviewTable({ reviews, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="table-wrapper">
      <table className="review-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Content</th>
            <th>Date-time</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review, index) => (
            <tr key={String(review._id)}>
              <td>{index + 1}</td>
              <td>{review.title}</td>
              <td>{review.content}</td>
              <td>{formatDate(review.createdAt)}</td>
              <td>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => navigate(`/${review._id}`)}
                >
                  Edit
                </button>
              </td>
              <td>
                <button
                  type="button"
                  className="button button-danger"
                  onClick={() => onDelete(review._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReviewTable;
