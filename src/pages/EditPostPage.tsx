import { useEffect, useState, type FormEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById, updatePost } from "../api/posts";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./EditPostPage.css";

const EditPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await getPostById(id!);
        setTitle(data.title);
        setContent(data.content);
      } catch {
        setError("Failed to load post");
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await updatePost(id!, title, content);
      navigate(`/posts/${id}`);
    } catch {
      setError("Failed to update post");
    }
  };

  if (loading) return <Loader />;
  if (error && !title) return <ErrorMessage message={error} />;

  return (
    <div className="edit-post-page">
      <div className="form-card">
        <h2>Edit Post</h2>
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
          <button type="submit">Save</button>
        </form>
      </div>
    </div>
  );
};

export default EditPostPage;
