import { useState, type FormEvent } from "react";
import type { Comment } from "../types";
import { useAuth } from "../context/AuthContext";
import { updateComment, deleteComment } from "../api/comments";
import "./CommentItem.css";

interface CommentItemProps {
  comment: Comment;
  onDeleted: (id: string) => void;
  onUpdated: (comment: Comment) => void;
}

const CommentItem = ({ comment, onDeleted, onUpdated }: CommentItemProps) => {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(comment.content);
  const [error, setError] = useState("");

  const isOwner = user?._id === comment.author;

  const handleUpdate = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await updateComment(comment._id, content);
      onUpdated(data);
      setEditing(false);
    } catch {
      setError("Failed to update comment");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await deleteComment(comment._id);
      onDeleted(comment._id);
    } catch {
      setError("Failed to delete comment");
    }
  };

  if (editing) {
    return (
      <div className="comment-item">
        {error && <p className="error-text">{error}</p>}
        <form onSubmit={handleUpdate} className="comment-edit-form">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            required
          />
          <div className="comment-edit-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={() => { setEditing(false); setContent(comment.content); }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="comment-item">
      {error && <p className="error-text">{error}</p>}
      <p className="comment-content">{comment.content}</p>
      {isOwner && (
        <div className="comment-actions">
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={handleDelete} className="delete-btn">Delete</button>
        </div>
      )}
    </div>
  );
};

export default CommentItem;
