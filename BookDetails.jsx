import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { FaArrowLeft, FaTrash, FaEdit } from "react-icons/fa";

export default function BookDetails() {
  const { id } = useParams();
  const nav = useNavigate();

  const [book, setBook] = useState(null);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const userId = localStorage.getItem("userId");
  const isAdmin = localStorage.getItem("isAdmin");

  const load = async () => {
    const res = await API.get(`/books/${id}`);
    setBook(res.data);
  };

  useEffect(() => { load(); }, []);

  // ADD COMMENT
  const sendComment = async () => {
    if (!text.trim()) return;
    await API.post(`/books/comment/${id}`, { text });
    setText("");
    load();
  };

  // EDIT COMMENT
  const updateComment = async () => {
    await API.put(`/books/comment/${id}/${editId}`, { text: editText });
    setEditId(null);
    setEditText("");
    load();
  };

  // DELETE COMMENT
  const deleteComment = async (cid) => {
    await API.delete(`/books/comment/${id}/${cid}`);
    load();
  };

  if (!book) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-indigo-950 to-purple-950 text-white p-10">

      <button onClick={() => nav(-1)}
        className="flex items-center gap-2 mb-8 text-white/70 hover:text-white">
        <FaArrowLeft /> Back
      </button>

      <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        <div className="relative">
          <img src={book.image} className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
        </div>

        <div className="p-10 space-y-4">
          <h1 className="text-4xl font-extrabold">{book.title}</h1>
          <p className="text-purple-300 text-lg">{book.author}</p>
          <p className="text-white/80">{book.description}</p>

          <div className="grid grid-cols-2 gap-4 text-sm mt-6">
            <div className="bg-white/10 p-3 rounded-xl">📖 Genre: {book.genre}</div>
            <div className="bg-white/10 p-3 rounded-xl">🏷 Category: {book.category}</div>
            <div className="bg-white/10 p-3 rounded-xl">🔢 ISBN: {book.isbn}</div>
            <div className="bg-white/10 p-3 rounded-xl">📦 Stock: {book.stock}</div>
          </div>
        </div>
      </div>

      {/* COMMENTS */}
      <div className="max-w-4xl mx-auto mt-12 bg-white/10 backdrop-blur-xl rounded-3xl p-6 space-y-4">

        <h2 className="text-xl font-bold">Comments</h2>

        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write your comment..."
          className="w-full p-3 rounded-xl bg-black/30 outline-none"
        />

        <button onClick={sendComment}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-2 rounded-full font-semibold">
          Post Comment
        </button>

        {book.comments?.map(c => (
          <div key={c._id} className="bg-black/40 p-4 rounded-xl space-y-2">

            <div className="flex justify-between items-center">
              <p className="font-semibold">{c.user?.name || "User"}</p>

              {(c.user?._id === userId || isAdmin) && (
                <div className="flex gap-3 text-lg">
                  <FaEdit onClick={() => { setEditId(c._id); setEditText(c.text); }}
                    className="cursor-pointer hover:text-yellow-400"/>
                  <FaTrash onClick={() => deleteComment(c._id)}
                    className="cursor-pointer hover:text-red-400"/>
                </div>
              )}
            </div>

            {editId === c._id ? (
              <>
                <textarea value={editText}
                  onChange={e => setEditText(e.target.value)}
                  className="w-full p-2 rounded bg-black/30"/>
                <button onClick={updateComment}
                  className="bg-green-600 px-4 py-1 rounded-full mt-2">Save</button>
              </>
            ) : (
              <p className="text-white/80">{c.text}</p>
            )}

            <p className="text-xs text-white/50">
              {new Date(c.createdAt).toLocaleString()}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}
