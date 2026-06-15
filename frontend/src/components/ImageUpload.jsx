import { useState } from "react";
import API from "../services/api";
import "./ImageUpload.css";

const ImageUpload = ({ onImageUpload }) => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleUpload = async () => {
    if (!image) {
      setError("Please select an image");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", image);

      const response = await API.post("/upload/image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const apiBase = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const imageUrl = `${apiBase}${response.data.imageUrl}`;
      setUploadedImage(imageUrl);
      if (onImageUpload) onImageUpload(imageUrl);
      setImage(null);
      setPreview("");
    } catch (err) {
      setError("Failed to upload image");
      console.log(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="image-upload">
      <h3>📸 Upload Task Image</h3>
      {error && <div className="error-message">{error}</div>}
      
      <div className="upload-input-group">
        <input
          type="file"
          accept="image/*"
          onChange={handleChange}
          id="image-input"
        />
        <label htmlFor="image-input">Choose Image</label>
      </div>

      {preview && (
        <div className="preview-container">
          <img src={preview} alt="Preview" className="preview-image" />
          <button onClick={handleUpload} disabled={uploading}>
            {uploading ? "Uploading..." : "Upload Image"}
          </button>
        </div>
      )}

      {uploadedImage && (
        <div className="uploaded-container">
          <p>✅ Image uploaded successfully!</p>
          <img src={uploadedImage} alt="Uploaded" className="uploaded-image" />
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
