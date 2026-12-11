import React from 'react';
import { useEffect, useState } from 'react';
import '../styles/reviewForm.css';

function ReviewForm({
  initialValues = { title: '', content: '' },
  onSave,
  onCancel,
  onDelete,
  submitLabel = 'Save',
  isSubmitting = false
}) {
  const [title, setTitle] = useState(initialValues.title);
  const [content, setContent] = useState(initialValues.content);
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(initialValues.title);
    setContent(initialValues.content);
  }, [initialValues.title, initialValues.content]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim() && !content.trim()) {
      setError('Title and content are required.');
      return;
    }
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    if (!content.trim()) {
      setError('Content is required.');
      return;
    }
    setError('');
    onSave({ title: title.trim(), content: content.trim() });
  };

  const handleReset = () => {
    setTitle('');
    setContent('');
    setError('');
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      {error && <div className="form-error" role="alert">{error}</div>}
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          disabled={isSubmitting}
        />
      </div>
      <div className="form-group">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          rows="7"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          disabled={isSubmitting}
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="button button-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
        <button type="button" className="button button-secondary" onClick={handleReset} disabled={isSubmitting}>
          Reset
        </button>
        <button type="button" className="button button-secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </button>
        {onDelete && (
          <button type="button" className="button button-danger" onClick={onDelete} disabled={isSubmitting}>
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

export default ReviewForm;
