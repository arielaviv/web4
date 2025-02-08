import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../api/posts";
import "./CreatePostPage.css";

const CreatePostPage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await createPost(title, content);
      navigate(`/posts/${data._id}`);
    } catch {
      setError("Failed to create post");
    }
  };

  return (
    <div className="create-post-page">
      <div className="form-card">
        <h2>Create Post</h2>
        {error && <p className="error-text">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <label>Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            required
          />
          <button type="submit">Create</button>
        </form>
      </div>
    </div>
  );
};

export default CreatePostPage;
