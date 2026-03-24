import { useEffect, useState } from "react";
import "./CommunityPage.css";
import {
  FaUserCircle,
  FaPaperPlane,
  FaArrowLeft,
  FaUsers,
  FaTrash,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

interface Post {
  _id: string;
  author: string;
  authorId: string;
  message: string;
  createdAt: string;
}

export function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName") || "Você";
  const userId = localStorage.getItem("userId");
  
  

  // 🔄 Carregar posts
  useEffect(() => {
    if (!token) {
      navigate("/signup");
      return;
    }

    fetch(`${import.meta.env.VITE_API_URL}/posts`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Não autorizado");
        return res.json();
      })
      .then((data) => setPosts(data))
      .catch((err) => {
        console.error("Erro ao carregar posts", err);
      });
  }, [token, navigate]);

  // ✍️ Enviar post
  const handleSend = async () => {
    if (!newMessage.trim()) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/posts`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            message: newMessage,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Erro ao enviar post");
      }

      const data = await res.json();
      setPosts([data, ...posts]);
      setNewMessage("");
    } catch (err) {
      console.error(err);
      alert("Erro ao enviar mensagem");
    }
  };

  // 🗑️ Excluir post (somente autor)
  const handleDelete = async (id: string) => {

    try {
      await fetch(
        `${import.meta.env.VITE_API_URL}/posts/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPosts(posts.filter((post) => post._id !== id));
    } catch {
      alert("Erro ao excluir post");
    }
  };

  const handleBack = () => {
    navigate("/vip");
  };

  return (
    <div className="community-container">
      <header className="community-header">
        <button className="back-button" onClick={handleBack}>
          <FaArrowLeft /> Voltar
        </button>

        <div className="community-title">
          <FaUsers className="community-icon" />
          <h1>Comunidade Impactflix</h1>
        </div>

        <p className="community-subtitle">
          Conecte-se, compartilhe ideias e faça networking com outros membros.
        </p>
      </header>

      <main className="community-feed">
        {posts.map((post) => (
          <div key={post._id} className="community-post">
            <FaUserCircle className="user-icon" />

            <div className="post-content">
              <div className="post-header">
                <strong>{post.author}</strong>
                <span>
                  {new Date(post.createdAt).toLocaleString()}
                </span>
              </div>

              <p>{post.message}</p>

              {String(post.authorId) === String(userId) && (
                <button
                  className="delete-post-btn"
                  onClick={() => handleDelete(post._id)}
                >
                  <FaTrash /> Excluir
                </button>
              )}
            </div>
          </div>
        ))}
      </main>

      <footer className="community-input">
        <input
          type="text"
          placeholder={`Escreva algo, ${userName}...`}
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>
          <FaPaperPlane />
        </button>
      </footer>
    </div>
  );
}
