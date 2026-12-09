/**
 * FILE: BlogForm.jsx
 * PATH: admin-frontend/src/components/blogs/BlogForm.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Blog data-entry form.
 * EXPORTS/DECLARATIONS: BlogForm
 * IMPORTS: react, ../../services/adminApi, ../common/MediaPicker, ./BlogForm.css
 * HOOKS: useEffect, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useState } from "react";
import { adminRequest } from "../../services/adminApi";
import MediaPicker from "../common/MediaPicker";
import "./BlogForm.css";

const blank = {
  title: "",
  slug: "",
  category: "",
  excerpt: "",
  content: "",
  image: "",
  published: false,
  publishedAt: "",
};

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function BlogForm({ blog, onCancel, onSaved }) {
  const [form, setForm] = useState(blank);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(
      blog
        ? {
            ...blank,
            ...blog,
            category: String(blog.category || ""),
            publishedAt: blog.publishedAt
              ? String(blog.publishedAt).slice(0, 10)
              : "",
          }
        : { ...blank }
    );
    setError("");
  }, [blog]);

  const change = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const title = form.title.trim();
      const category = form.category.trim();

      if (!title) throw new Error("Please enter a blog title.");
      if (!category) throw new Error("Please enter a blog category.");
      if (!form.content.trim()) throw new Error("Please enter the article content.");

      const id = blog?._id || blog?.id;
      const payload = {
        ...form,
        title,
        category,
        slug: slugify(form.slug || title),
        excerpt: form.excerpt.trim(),
        content: form.content.trim(),
      };

      await adminRequest(id ? `/blogs/${id}` : "/blogs", {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });

      onSaved?.(id ? "Blog updated successfully." : "Blog created successfully.");
    } catch (submitError) {
      setError(submitError.message || "Unable to save blog.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="admin-form blog-form" onSubmit={submit}>
      <h2>{blog ? "Edit blog post" : "Create blog post"}</h2>
      {error && <div className="alert error-alert wide" role="alert">{error}</div>}

      <label className="field">
        Title *
        <input required value={form.title} onChange={(event) => change("title", event.target.value)} placeholder="Article title" />
      </label>

      <label className="field">
        Slug
        <input value={form.slug} onChange={(event) => change("slug", event.target.value)} placeholder="article-title" />
      </label>

      <label className="field">
        Category *
        <input required maxLength={80} value={form.category} onChange={(event) => change("category", event.target.value)} placeholder="e.g. IoT, Robotics, Coding" />
      </label>

      <label className="field">
        Publish date
        <input type="date" value={form.publishedAt} onChange={(event) => change("publishedAt", event.target.value)} />
      </label>

      <label className="field wide">
        Excerpt
        <textarea rows="2" value={form.excerpt} onChange={(event) => change("excerpt", event.target.value)} placeholder="Short article summary" />
      </label>

      <label className="field wide">
        Article content *
        <textarea rows="9" required value={form.content} onChange={(event) => change("content", event.target.value)} placeholder="Write the full article here" />
      </label>

      <MediaPicker label="Cover image" value={form.image} onChange={(value) => change("image", value)} />

      <label className="field checkbox-field wide">
        <input type="checkbox" checked={!!form.published} onChange={(event) => change("published", event.target.checked)} />
        Publish this post
      </label>

      <div className="admin-form__actions">
        <button type="submit" disabled={saving}>{saving ? "Saving…" : blog ? "Save changes" : "Create blog"}</button>
        <button type="button" onClick={onCancel} disabled={saving}>Cancel</button>
      </div>
    </form>
  );
}
