import { Post } from "../types/Post";
import { useNavigate } from "react-router-dom";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard = ({ post, onDelete }: Props) => {
  const navigate = useNavigate();

  const handleDelete = () => {
if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
  onDelete(post.id);
}

  };

  return (
    <div className="border rounded-lg p-3 shadow-md">
      <img src={post.thumbnail} alt={post.title} className="w-full h-40 object-cover rounded" />
      <h2 className="text-lg font-semibold mt-2">{post.title}</h2>
      <p className="text-sm text-gray-600">
        {post.author} - {post.date}
      </p>
      <p className="text-gray-700 mt-1">{post.content.slice(0, 100)}...</p>
      <div className="flex justify-between mt-3">
        <button
          onClick={() => navigate(`/posts/${post.id}`)}
          className="text-blue-600 underline"
        >
          Đọc thêm
        </button>
        <button onClick={handleDelete} className="text-red-500 underline">
          Xóa
        </button>
      </div>
    </div>
  );
};

export default PostCard;
