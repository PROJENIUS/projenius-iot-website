/**
 * FILE: ProjectLabForm.jsx
 * PATH: admin-frontend/src/components/projects/ProjectLabForm.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: ProjectLab data-entry form.
 * EXPORTS/DECLARATIONS: ProjectLabForm
 * IMPORTS: react, ../common/MediaPicker, ./ProjectLabForm.css
 * HOOKS: useEffect, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useState } from "react";
import MediaPicker from "../common/MediaPicker";
import "./ProjectLabForm.css";

const blank = {
  title: "",
  description: "",
  category: "",
  image: "",
  technologies: "",
  active: true,
};

export default function ProjectLabForm({ initialData, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(
      initialData
        ? {
            ...blank,
            ...initialData,
            category: String(initialData.category || ""),
            technologies: Array.isArray(initialData.technologies)
              ? initialData.technologies.join("\n")
              : initialData.technologies || "",
          }
        : { ...blank }
    );
    setError("");
  }, [initialData]);

  const change = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  function submit(event) {
    event.preventDefault();
    setError("");

    const title = form.title.trim();
    const category = form.category.trim();
    const description = form.description.trim();

    if (!title) return setError("Please enter a project title.");
    if (!category) return setError("Please enter a project category.");
    if (!description) return setError("Please enter a project description.");

    onSubmit?.({
      ...form,
      title,
      category,
      description,
      technologies: form.technologies
        .split("\n")
        .map((value) => value.trim())
        .filter(Boolean),
    });
  }

  return (
    <form className="admin-form project-form" onSubmit={submit}>
      <h2>{initialData ? "Edit project" : "Create project"}</h2>
      {error && <div className="alert error-alert wide" role="alert">{error}</div>}

      <label className="field">
        Project title *
        <input required value={form.title} onChange={(event) => change("title", event.target.value)} placeholder="Smart irrigation system" />
      </label>

      <label className="field">
        Category *
        <input required maxLength={80} value={form.category} onChange={(event) => change("category", event.target.value)} placeholder="e.g. IoT, Robotics, Smart Home" />
      </label>

      <label className="field wide">
        Description *
        <textarea required rows="4" value={form.description} onChange={(event) => change("description", event.target.value)} placeholder="Describe this project" />
      </label>

      <MediaPicker label="Project image" value={form.image} onChange={(value) => change("image", value)} />

      <label className="field wide">
        Technologies (one per line)
        <textarea rows="3" value={form.technologies} onChange={(event) => change("technologies", event.target.value)} placeholder={"ESP32\nArduino\nReact"} />
      </label>

      <label className="field checkbox-field wide">
        <input type="checkbox" checked={!!form.active} onChange={(event) => change("active", event.target.checked)} />
        Active project
      </label>

      <div className="admin-form__actions">
        <button type="submit" disabled={saving}>{saving ? "Saving…" : initialData ? "Save changes" : "Create project"}</button>
        <button type="button" onClick={onCancel} disabled={saving}>Cancel</button>
      </div>
    </form>
  );
}
