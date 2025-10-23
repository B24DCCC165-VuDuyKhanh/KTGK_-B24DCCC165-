import { Post } from "../types/Post";
import PostCard from "./PostCard";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostList = ({ posts, onDelete }: Props) => {
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  const filteredPosts = posts.filter(p =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">
          Danh sách bài viết ({filteredPosts.length})
        </h2>
        <button
          onClick={() => navigate("/create")}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Viết bài mới
        </button>
      </div>
      <input
        type="text"
        placeholder="Tìm kiếm theo tiêu đề..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="border p-2 w-full mb-4 rounded"
      />
      <div className="grid grid-cols-3 gap-4">
        {filteredPosts.map(post => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
};

export default PostList;
