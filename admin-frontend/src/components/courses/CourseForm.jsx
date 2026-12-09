/**
 * FILE: CourseForm.jsx
 * PATH: admin-frontend/src/components/courses/CourseForm.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Course data-entry form.
 * EXPORTS/DECLARATIONS: CourseForm
 * IMPORTS: react, ../../services/adminApi, ../common/MediaPicker, ../../utils/currency.js
 * HOOKS: useEffect, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useState } from "react";
import { adminRequest } from "../../services/adminApi";
import MediaPicker from "../common/MediaPicker";
import "./CourseForm.css";
import { getNumericPriceInput } from "../../utils/currency.js";
const blank = {
  title: "",
  slug: "",
  description: "",
  category: "",
  ageRange: "",
  duration: "",
  level: "Beginner",
  price: "",
  image: "",
  active: true,
};

// Store a plain numeric price in MongoDB, without a currency symbol.
function normalizeCoursePrice(value) {
  const raw = String(value ?? "").trim();

  if (!raw) return "Contact us";

  if (/^contact\s+us$/i.test(raw)) return "Contact us";

  const numericValue = raw.replace(/,/g, "");
  const match = numericValue.match(/-?\d+(?:\.\d{1,2})?/);

  if (!match) {
    throw new Error("Enter a valid price or leave it empty for Contact us.");
  }

  const amount = Number(match[0]);

  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("Enter a valid non-negative course price.");
  }

  return String(amount);
}

function createSlug(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function CourseForm({ course, onCancel, onSaved }) {
  const [form, setForm] = useState({ ...blank });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(
      course
        ? {
            ...blank,
            ...course,
            category: String(course.category ?? ""),
            price: getNumericPriceInput(course.price),
          }
        : { ...blank }
    );

    setError("");
  }, [course]);

  const change = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const title = String(form.title || "").trim();
      const category = String(form.category || "").trim();

      if (!title) {
        throw new Error("Please enter a course title.");
      }

      if (!category) {
        throw new Error("Please enter a course category.");
      }

      const payload = {
        ...form,
        title,
        category,
        price: normalizeCoursePrice(form.price),
        slug: createSlug(form.slug || title),
      };

      const id = course?._id || course?.id;

      await adminRequest(id ? `/courses/${id}` : "/courses", {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });

      onSaved?.(
        id
          ? "Course updated successfully."
          : "Course created successfully."
      );
    } catch (submitError) {
      setError(submitError.message || "Unable to save course.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="admin-form course-form" onSubmit={submit}>
      <h2>{course ? "Edit course" : "Create course"}</h2>

      {error && (
        <div className="alert error-alert wide">{error}</div>
      )}

      <label className="field">
        Course title *
        <input
          required
          value={form.title}
          onChange={(event) => change("title", event.target.value)}
          placeholder="e.g. Junior Robotics"
        />
      </label>

      <label className="field">
        Category *
        <input
          required
          maxLength={80}
          value={form.category}
          onChange={(event) => change("category", event.target.value)}
          placeholder="e.g. Robotics, IoT, Coding"
        />
      </label>

      <label className="field">
        Slug
        <input
          value={form.slug}
          onChange={(event) => change("slug", event.target.value)}
          placeholder="junior-robotics"
        />
      </label>

      <label className="field">
        Age range
        <input
          value={form.ageRange}
          onChange={(event) => change("ageRange", event.target.value)}
          placeholder="8–12 years"
        />
      </label>

      <label className="field">
        Duration
        <input
          value={form.duration}
          onChange={(event) => change("duration", event.target.value)}
          placeholder="6 weeks"
        />
      </label>

      <label className="field">
        Level
        <select
          value={form.level}
          onChange={(event) => change("level", event.target.value)}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </label>

      <label className="field">
        Price (INR)
        <input
          value={form.price}
          onChange={(event) => change("price", event.target.value)}
          placeholder="3000"
          inputMode="decimal"
        />
      </label>

      <label className="field wide">
        Description
        <textarea
          rows="4"
          value={form.description}
          onChange={(event) => change("description", event.target.value)}
          placeholder="Course details"
        />
      </label>

      <MediaPicker
        label="Course image"
        value={form.image}
        onChange={(value) => change("image", value)}
      />

      <label className="field checkbox-field wide">
        <input
          type="checkbox"
          checked={!!form.active}
          onChange={(event) => change("active", event.target.checked)}
        />
        Published / active
      </label>

      <div className="admin-form__actions">
        <button type="submit" disabled={saving}>
          {saving ? "Saving…" : course ? "Save changes" : "Create course"}
        </button>

        <button type="button" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
      </div>
    </form>
  );
}
