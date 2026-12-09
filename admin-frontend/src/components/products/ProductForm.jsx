import { useEffect, useState } from "react";
import MediaPicker from "../common/MediaPicker";

const blankProduct = {
  name: "",
  slug: "",
  category: "",
  badge: "",
  tone: "blue",
  description: "",
  features: "",
  components: "",
  specifications: "",
  ageRange: "",
  application: "",
  audience: "",
  projects: "",
  price: "Contact us",
  image: "",
  popular: false,
  active: true,
  sortOrder: 0,
};

function toLines(value) {
  return Array.isArray(value) ? value.join("\n") : "";
}

function createSlug(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function splitLines(value) {
  return String(value || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function ProductForm({ product, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(blankProduct);
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(
      product
        ? {
            ...blankProduct,
            ...product,
            features: toLines(product.features),
            components: toLines(product.components),
            specifications: toLines(product.specifications),
          }
        : blankProduct,
    );
    setSlugTouched(Boolean(product));
    setError("");
  }, [product]);

  function change(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
      ...(field === "name" && !slugTouched
        ? { slug: createSlug(value) }
        : {}),
    }));
    if (field === "slug") setSlugTouched(true);
    setError("");
  }

  function submit(event) {
    event.preventDefault();
    const name = form.name.trim();
    const category = form.category.trim();
    const slug = createSlug(form.slug || name);

    if (!name || !category || !slug) {
      setError("Enter a product name, category and valid slug.");
      return;
    }

    onSubmit({
      ...form,
      name,
      slug,
      category,
      badge: form.badge.trim(),
      description: form.description.trim(),
      features: splitLines(form.features),
      components: splitLines(form.components),
      specifications: splitLines(form.specifications),
      ageRange: form.ageRange.trim(),
      application: form.application.trim(),
      audience: form.audience.trim(),
      projects: form.projects.trim(),
      price: form.price.trim() || "Contact us",
      sortOrder: Number(form.sortOrder) || 0,
    });
  }

  return (
    <form className="admin-form product-form" onSubmit={submit}>
      <h2>{product ? "Edit product" : "Create product"}</h2>
      {error && (
        <div className="alert error-alert wide" role="alert">
          {error}
        </div>
      )}

      <label className="field">
        Product name *
        <input
          required
          maxLength={120}
          value={form.name}
          onChange={(event) => change("name", event.target.value)}
          placeholder="e.g. IoT Learning Kit"
        />
      </label>

      <label className="field">
        Category *
        <input
          required
          maxLength={80}
          value={form.category}
          onChange={(event) => change("category", event.target.value)}
          placeholder="e.g. IoT Kits"
        />
      </label>

      <label className="field">
        Slug *
        <input
          required
          value={form.slug}
          onChange={(event) => change("slug", event.target.value)}
          placeholder="iot-learning-kit"
        />
      </label>

      <label className="field">
        Age range
        <input
          value={form.ageRange}
          onChange={(event) => change("ageRange", event.target.value)}
          placeholder="e.g. 10–16 years"
        />
      </label>

      <label className="field">
        Badge
        <input
          value={form.badge}
          onChange={(event) => change("badge", event.target.value)}
          placeholder="Beginner level"
        />
      </label>

      <label className="field">
        Card color
        <select
          value={form.tone}
          onChange={(event) => change("tone", event.target.value)}
        >
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="purple">Purple</option>
          <option value="orange">Orange</option>
        </select>
      </label>

      <label className="field">
        Price
        <input
          value={form.price}
          onChange={(event) => change("price", event.target.value)}
          placeholder="Contact us"
        />
      </label>

      <label className="field">
        Intended audience
        <input
          value={form.audience}
          onChange={(event) => change("audience", event.target.value)}
          placeholder="School and college students"
        />
      </label>

      <label className="field">
        Example projects
        <input
          value={form.projects}
          onChange={(event) => change("projects", event.target.value)}
          placeholder="e.g. 8+"
        />
      </label>

      <label className="field">
        Sort order
        <input
          type="number"
          min="0"
          value={form.sortOrder}
          onChange={(event) => change("sortOrder", event.target.value)}
        />
      </label>

      <label className="field wide">
        Description
        <textarea
          rows="3"
          maxLength={1200}
          value={form.description}
          onChange={(event) => change("description", event.target.value)}
        />
      </label>

      <label className="field wide">
        Key features (one per line)
        <textarea
          rows="4"
          value={form.features}
          onChange={(event) => change("features", event.target.value)}
          placeholder={"Sensor experiments\nGuided project work"}
        />
      </label>

      <label className="field wide">
        Components included (one per line)
        <textarea
          rows="4"
          value={form.components}
          onChange={(event) => change("components", event.target.value)}
          placeholder={"ESP32 board\nTemperature sensor"}
        />
      </label>

      <label className="field wide">
        Technical specifications (one per line)
        <textarea
          rows="4"
          value={form.specifications}
          onChange={(event) => change("specifications", event.target.value)}
          placeholder={"Wi-Fi enabled\nUSB powered"}
        />
      </label>

      <label className="field wide">
        Application / learning outcome
        <textarea
          rows="3"
          maxLength={1200}
          value={form.application}
          onChange={(event) => change("application", event.target.value)}
          placeholder="What can learners make with this kit?"
        />
      </label>

      <MediaPicker
        label="Product image"
        value={form.image}
        onChange={(value) => change("image", value)}
      />

      <label className="field checkbox-field">
        <input
          type="checkbox"
          checked={Boolean(form.popular)}
          onChange={(event) => change("popular", event.target.checked)}
        />
        Featured product
      </label>

      <label className="field checkbox-field">
        <input
          type="checkbox"
          checked={Boolean(form.active)}
          onChange={(event) => change("active", event.target.checked)}
        />
        Published / active
      </label>

      <div className="admin-form__actions">
        <button type="submit" disabled={saving}>
          {saving ? "Saving…" : product ? "Save changes" : "Create product"}
        </button>
        <button type="button" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
      </div>
    </form>
  );
}
