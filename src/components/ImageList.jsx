import { useEffect, useState } from "react";
import { FaThumbsUp, FaCommentDots } from "react-icons/fa"; //import icon
import "./ImageList.css";

function ImageList() {
  const [images, setImages] = useState([]);
  const [commentInputs, setCommentInputs] = useState({});

  useEffect(() => {
    fetch("https://img-review-be-sbc8.onrender.com/api/images")
      .then((res) => res.json())
      .then(setImages);
  });

  const handleLike = (id) => {
    fetch(`https://img-review-be-sbc8.onrender.com/api/images/${id}/like`, {
      method: "POST",
    });

    fetch("https://img-review-be-sbc8.onrender.com/api/images")
      .then((res) => res.json())
      .then(setImages);
  };

  const handleComment = (id) => {
    const text = commentInputs[id];
    if (!text) return;

    fetch(`https://img-review-be-sbc8.onrender.com/api/images/${id}/comment`, {
      method: "POST",
      headers: { "Content-Type": "Application/json" },
      body: JSON.stringify({ text }),
    });

    setCommentInputs({ ...commentInputs, [id]: "" });

    fetch("https://img-review-be-sbc8.onrender.com/api/images")
      .then((res) => res.json())
      .then(setImages);
  };

  return (
    <div className="image-list-container">
      <h1>Gallery</h1>
      <div className="image-grid">
        {images.map((i) => (
          <div key={i._id} className="image-card ">
            <img src={i.secure_url} alt={i.originalname} width={200} />
            {/* nút like thành icon */}
            <button onClick={() => handleLike(i._id)}>
              <FaThumbsUp /> {i.likes}
            </button>
            Comments:
            <ul>
              {i.comments.map((cmt, idx) => (
                <li key={idx}>{cmt.text}</li>
              ))}
            </ul>
            <input
              type="text"
              value={commentInputs[i._id] || ""}
              onChange={(e) =>
                setCommentInputs({ ...commentInputs, [i._id]: e.target.value })
              }
              placeholder="What do you think?"
            />
            {/* nút gửi cmt thành icon */}
            <button onClick={() => handleComment(i._id)}>
              <FaCommentDots />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImageList;
