import { useCallback, useEffect, useState } from "react";
import { adminRequest } from "../../services/adminApi";
import { getArray } from "../../utils/constants";
import DataTable from "../common/DataTable";
import PanelHead from "../common/PanelHead";
import ProductForm from "./ProductForm";
import "./ProductsPage.css";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await adminRequest("/products");
      setProducts(getArray(response, "products", "data"));
    } catch (loadError) {
      setError(loadError.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  function openCreateForm() {
    setEditingProduct(null);
    setShowForm(true);
  }

  function openEditForm(product) {
    setEditingProduct(product);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingProduct(null);
  }

  async function handleSubmit(payload) {
    setSaving(true);
    setError("");

    try {
      const id = editingProduct?._id || editingProduct?.id;
      await adminRequest(id ? `/products/${id}` : "/products", {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      closeForm();
      await loadProducts();
    } catch (saveError) {
      setError(saveError.message || "Unable to save product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.name}"?`)) return;

    setError("");
    try {
      const id = product._id || product.id;
      await adminRequest(`/products/${id}`, { method: "DELETE" });
      await loadProducts();
    } catch (deleteError) {
      setError(deleteError.message || "Unable to delete product.");
    }
  }

  const columns = [
    {
      key: "name",
      label: "Product",
      render: (product) => (
        <div className="product-admin-name">
          <strong>{product.name}</strong>
          <small>{product.category || "Uncategorized"}</small>
        </div>
      ),
    },
    {
      key: "price",
      label: "Price",
      render: (product) => product.price || "Contact us",
    },
    {
      key: "active",
      label: "Status",
      render: (product) => (product.active ? "Published" : "Draft"),
    },
    {
      key: "sortOrder",
      label: "Order",
      render: (product) => product.sortOrder ?? 0,
    },
    {
      key: "actions",
      label: "Actions",
      render: (product) => (
        <div className="admin-table__actions">
          <button type="button" onClick={() => openEditForm(product)}>
            Edit
          </button>
          <button type="button" onClick={() => handleDelete(product)}>
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <section className="page products-admin-page">
      <PanelHead
        title="Product & Kit Management"
        description="Manage published IoT kits, product details and technical specifications."
        actionLabel={showForm ? "Back to Products" : "Add Product"}
        onAction={showForm ? closeForm : openCreateForm}
      />

      {error && (
        <div className="admin-error" role="alert">
          {error}
        </div>
      )}

      {showForm ? (
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          saving={saving}
        />
      ) : loading ? (
        <p role="status">Loading products…</p>
      ) : (
        <DataTable
          columns={columns}
          rows={products}
          emptyMessage="No products found. Create your first IoT kit."
        />
      )}
    </section>
  );
}
