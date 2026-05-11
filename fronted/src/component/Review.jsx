import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Review = () => {
  const { id } = useParams();
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(1);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `http://localhost:3000/api/products/${id}/reviews`,
        { comment, rating },
        { withCredentials: true }
      );
      setMessage("Review added successfully ✅");
      setComment("");
      setRating(1);
      console.log(res.data);
      window.location.reload()
    } catch (err) {
      setMessage("Error adding review ❌");
      console.error(err.response?.data || err.message);
    }
  };

  const stars = ["1 ⭐", "2 ⭐⭐", "3 ⭐⭐⭐", "4 ⭐⭐⭐⭐", "5 ⭐⭐⭐⭐⭐"];

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 max-w-lg">
      <h2 className="text-xl font-black text-white mb-1">Write a <span className="text-yellow-400">Review</span></h2>
      <div className="h-0.5 w-10 bg-yellow-400 rounded-full mb-5" />

      {message && (
        <div className="mb-4 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm text-center py-2 px-4 rounded-xl">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-xl px-4 py-3 outline-none focus:border-yellow-400 transition-colors text-sm"
          >
            {stars.map((s, i) => <option key={i} value={i + 1}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            rows="3"
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-xl px-4 py-3 outline-none focus:border-yellow-400 transition-colors placeholder-gray-500 text-sm resize-none"
            placeholder="Share your experience..."
          />
        </div>
        <button
          type="submit"
          className="w-full bg-yellow-400 text-gray-950 py-3 rounded-xl font-black hover:bg-yellow-300 transition-colors text-sm uppercase tracking-wider"
        >
          Submit Review →
        </button>
      </form>
    </div>
  );
};

export default Review;