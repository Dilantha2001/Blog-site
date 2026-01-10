import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { baseUrl } from "../URL";
import Editor from "./Editor";

const CreateBlogs = () => {
  const navigate = useNavigate();
  const id = localStorage.getItem("userId");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null); // changed to null
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      // --- පියවර 1: Image එක Upload කරලා URL එක ගන්න ---
      const uploadData = new FormData();
      uploadData.append("image", file);

      const uploadResponse = await fetch(`${baseUrl}/api/v1/upload`, {
        method: "POST",
        body: uploadData,
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error("Image upload failed");
      }

      const imageUrl = uploadResult.url; // Google Cloud එකෙන් ආපු URL එක

      // --- පියවර 2: Blog එක Create කරන්න ---
      const blogData = {
        user: id,
        title: title,
        description: description,
        image: imageUrl, // File එක වෙනුවට දැන් URL එක යවන්නේ
      };

      const response = await fetch(`${baseUrl}/api/v1/blogs/create-blog`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(blogData),
      });

      if (response.ok) {
        toast.success("Blog Created Successfully!");
        navigate("/my-blogs");
        window.location.reload();
      } else {
        toast.error("Failed to create blog");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div
        className="create-box"
        style={{
          width: "80%",
          margin: "auto",
          padding: "20px",
          boxShadow: "10px 10px 20px #ccc",
          borderRadius: 10,
          display: "flex",
          flexDirection: "column",
          marginTop: "30px",
        }}
      >
        <h1>Create A New Post</h1>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(ev) => setTitle(ev.target.value)}
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={(ev) => setFile(ev.target.files[0])}
          required
        />

        <Editor value={description} onChange={setDescription} />

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: "15px",
            backgroundColor: "#000",
            color: "#fff",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          {loading ? "Uploading..." : "Create Post"}
        </button>
      </div>
    </form>
  );
};

export default CreateBlogs;
