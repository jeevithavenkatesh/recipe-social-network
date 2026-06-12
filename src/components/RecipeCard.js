import React, { useState } from "react";

function RecipeCard({ title, description, image }) {
  const [likes, setLikes] = useState(0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const addComment = () => {
    if (comment.trim() === "") return;

    setComments([...comments, comment]);
    setComment("");
  };

  return (
    <div className="card mt-4 shadow">

      <img
        src={image}
        alt={title}
        height="250"
        style={{ objectFit: "cover" }}
      />

      <div className="card-body">

        <h4>{title}</h4>

        <p>{description}</p>

        <button
          className="btn btn-danger me-2"
          onClick={() => setLikes(likes + 1)}
        >
          ❤️ Like
        </button>

        <span>{likes} Likes</span>

        <hr />

        <h6>Comments</h6>

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button
          className="btn btn-primary btn-sm"
          onClick={addComment}
        >
          Add Comment
        </button>

        <ul className="mt-3">
          {comments.map((c, index) => (
            <li key={index}>{c}</li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default RecipeCard;