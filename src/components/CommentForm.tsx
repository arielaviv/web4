import { useState, type FormEvent } from "react";
import { createComment } from "../api/comments";
import type { Comment } from "../types";
import "./CommentForm.css";

interface CommentFormProps {
  postId: string;
  onCreated: (comment: Comment) => void;
}

const CommentForm = ({ postId, onCreated }: CommentFormProps) => {
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await createComment(postId, content);
      onCreated(data);
      setContent("");
    } catch {
      setError("Failed to add comment");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      {error && <p className="error-text">{error}</p>}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write a comment..."
        rows={3}
        required
      />
      <button type="submit">Add Comment</button>
    </form>
  );
};

export default CommentForm;
