import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Post } from "../types/Post";
import "../App.css";
interface Props {
  posts?: Post[];
  onSubmit: (post: Post) => void;
}

const PostForm = ({ posts, onSubmit }: Props) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const editing = !!id;
  const existingPost = posts?.find((p) => p.id === Number(id));

  const [title, setTitle] = useState(existingPost?.title || "");
  const [author, setAuthor] = useState(existingPost?.author || "");
  const [thumbnail, setThumbnail] = useState(existingPost?.thumbnail || "");
  const [content, setContent] = useState(existingPost?.content || "");
  const [category, setCategory] = useState(existingPost?.category || "Khác");

  useEffect(() => {
    if (editing && !existingPost) navigate("/");
  }, [editing, existingPost, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (title.length < 10) return alert("Tiêu đề ít nhất 10 ký tự");
    if (author.length < 3) return alert("Tác giả ít nhất 3 ký tự");
    if (content.length < 50) return alert("Nội dung ít nhất 50 ký tự");

    const newPost: Post = {
      id: existingPost ? existingPost.id : Date.now(),
      title,
      author,
      thumbnail,
      content,
      category,
      date: existingPost
        ? existingPost.date
        : new Date().toISOString().split("T")[0],
    };

    onSubmit(newPost);
    alert(editing ? "Cập nhật thành công!" : "Đăng bài thành công!");
    navigate(editing ? `/posts/${newPost.id}` : "/");
  };

  return (
    <div className="post-form-container">
      <h2>{editing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tiêu đề"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Tác giả"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <input
          type="text"
          placeholder="URL ảnh"
          value={thumbnail}
          onChange={(e) => setThumbnail(e.target.value)}
        />

        <textarea
          rows={8}
          placeholder="Nội dung bài viết..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Công nghệ</option>
          <option>Du lịch</option>
          <option>Ẩm thực</option>
          <option>Đời sống</option>
          <option>Chủ Đề</option>
        </select>

        <div className="form-buttons">
          <button type="submit">
            {editing ? "Cập nhật" : "Đăng bài"}
          </button>
          <button
            type="button"
            onClick={() => navigate(editing ? `/posts/${id}` : "/")}
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
