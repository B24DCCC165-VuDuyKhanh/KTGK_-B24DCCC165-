import { useParams, useNavigate } from "react-router-dom";
import { Post } from "../types/Post";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostDetail = ({ posts, onDelete }: Props) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết!</p>;

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
  onDelete(post.id);
  navigate("/");
}

  };

  return (
    <div>
      <img src={post.thumbnail} alt={post.title} className="w-full h-80 object-cover rounded" />
      <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
      <p className="text-gray-600 mb-2">
        {post.author} - {post.date} | {post.category}
      </p>
      <p className="mt-4">{post.content}</p>
      <div className="flex gap-3 mt-6">
        <button onClick={() => navigate("/")} className="bg-gray-400 px-3 py-1 rounded text-white">
          Quay lại
        </button>
        <button
          onClick={() => navigate(`/posts/edit/${post.id}`)}
          className="bg-blue-600 px-3 py-1 rounded text-white"
        >
          Chỉnh sửa
        </button>
        <button onClick={handleDelete} className="bg-red-600 px-3 py-1 rounded text-white">
          Xóa
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
