import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getPostById, deletePost } from "../api/posts";
import { getCommentsByPost } from "../api/comments";
import { useAuth } from "../context/AuthContext";
import type { Post, Comment } from "../types";
import CommentItem from "../components/CommentItem";
import CommentForm from "../components/CommentForm";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import "./PostDetailPage.css";

const PostDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postRes, commentsRes] = await Promise.all([
          getPostById(id!),
          getCommentsByPost(id!),
        ]);
        setPost(postRes.data);
        setComments(commentsRes.data);
      } catch {
        setError("Failed to load post");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleDeletePost = async () => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await deletePost(id!);
      navigate("/");
    } catch {
      setError("Failed to delete post");
    }
  };

  const handleCommentCreated = (comment: Comment) => {
    setComments((prev) => [...prev, comment]);
  };

  const handleCommentDeleted = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c._id !== commentId));
  };

  const handleCommentUpdated = (updated: Comment) => {
    setComments((prev) => prev.map((c) => (c._id === updated._id ? updated : c)));
  };

  if (loading) return <Loader />;
  if (error || !post) return <ErrorMessage message={error || "Post not found"} />;

  const isOwner = user?._id === post.sender;

  return (
    <div className="post-detail-page">
      <article className="post-detail">
        <h1>{post.title}</h1>
        <p className="post-detail-content">{post.content}</p>
        {isOwner && (
          <div className="post-detail-actions">
            <Link to={`/posts/${post._id}/edit`} className="edit-btn">Edit</Link>
            <button onClick={handleDeletePost} className="delete-btn">Delete</button>
          </div>
        )}
      </article>

      <section className="comments-section">
        <h2>Comments ({comments.length})</h2>
        <div className="comments-list">
          {comments.map((comment) => (
            <CommentItem
              key={comment._id}
              comment={comment}
              onDeleted={handleCommentDeleted}
              onUpdated={handleCommentUpdated}
            />
          ))}
        </div>
        {user && <CommentForm postId={post._id} onCreated={handleCommentCreated} />}
      </section>
    </div>
  );
};

export default PostDetailPage;
