import { useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa"; //import icon
import "./UploadForm.css";

function UploadForm() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage("Vui lòng chọn ảnh để đăng!");
      return;
    }
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch(
        "https://img-review-be-sbc8.onrender.com/api/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (data.success) {
        setMessage("Đăng ảnh thành công!");
      } else {
        setMessage("Lỗi: " + data.error);
      }
    } catch (err) {
      setMessage("Kết nối đến server thất bại!");
    }
  };

  return (
    <div className="upload-container">
      <h1>Upload Image</h1>
      <form onSubmit={handleSubmit} className="upload-form">
        {/* label chọn ảnh */}
        <label htmlFor="file-input" className="file-label">
          Chọn ảnh
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          id="file-input" // id này dùng để liên  kết label và input, khi ng dùng click "Chọn ảnh" thì cửa sổ chọn file hiện ra
          className="file-input"
        />
        {/* nút đăng thành icon */}
        <button type="submit" className="upload-btn">
          <FaCloudUploadAlt />
        </button>
        <div>{message}</div>
      </form>
    </div>
  );
}

export default UploadForm;
