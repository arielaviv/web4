import { Link } from "react-router-dom";
import type { Post } from "../types";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  return (
    <div className="post-card">
      <Link to={`/posts/${post._id}`} className="post-card-title">
        {post.title}
      </Link>
      <p className="post-card-content">{post.content}</p>
    </div>
  );
};

export default PostCard;
