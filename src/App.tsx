import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";
import { useState } from "react";
import { initialPosts } from "../src/types/data";
import { Post } from "../src/types/Post";

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const addPost = (newPost: Post) => setPosts([...posts, newPost]);
  const updatePost = (updatedPost: Post) =>
    setPosts(posts.map(p => (p.id === updatedPost.id ? updatedPost : p)));
  const deletePost = (id: number) =>
    setPosts(posts.filter(p => p.id !== id));

  return (
    <Router>
      <Navbar />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/posts" />} />
          <Route path="/posts" element={<PostList posts={posts} onDelete={deletePost} />} />
          <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={deletePost} />} />
          <Route path="/create" element={<PostForm onSubmit={addPost} />} />
          <Route path="/posts/edit/:id" element={<PostForm posts={posts} onSubmit={updatePost} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
