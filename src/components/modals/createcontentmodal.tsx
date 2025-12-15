"use client";

import { useState } from "react";
import "./modal.css"
import { useCreateContent } from "@/context/createcontentcontext";

export default function CreateContentModal() {
  const { isOpen, type, closeModal, submitBlog } = useCreateContent();
  const [form, setForm] = useState<any>({});

  // ✅ ADD THIS: Don't render if modal is not open
  if (!isOpen || type !== "blog") return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const MAX_FILE_SIZE = 1 * 1024 * 1024;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Only image files are allowed");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      alert("Image must be less than 1 MB");
      return;
    }

    setForm((prev: any) => ({
      ...prev,
      coverImage: file,
    }));
  };

  return (
    <div className="modal-backdrop" onClick={closeModal}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create Blog Post</h2>
          <button className="modal-close" onClick={closeModal}>✕</button>
        </div>

        <div className="modal-content">
          <input name="title" placeholder="Blog Title" onChange={handleChange} />
          <textarea name="excerpt" placeholder="Write your excerpt here..." onChange={handleChange} />
          <input name="author" placeholder="Author Name" onChange={handleChange} />
          <input name="date" placeholder="Publication Date" onChange={handleChange} />
          <input type="file" accept="image/*" onChange={handleImageChange} className="file-input" />
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={closeModal}>Cancel</button>
          <button className="btn-submit" onClick={() => submitBlog(form)}>Publish Blog</button>
        </div>
      </div>
    </div>
  );
}

