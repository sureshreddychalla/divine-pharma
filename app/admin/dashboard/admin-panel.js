
"use client";

import "./admin-panel.css";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminPanel({ adminEmail }) {
  const [activeTab, setActiveTab] = useState("overview");

  const [products, setProducts] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const emptyForm = {
    product_name: "",
    cas_number: "",
    minimum_order: "",
    color: "",
    package_size: "",
    packaging_type: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  // =====================================
  // FETCH PRODUCTS AND INQUIRIES
  // =====================================

  useEffect(() => {
    fetchProducts();
    fetchInquiries();
  }, []);

  async function fetchProducts() {
    setLoading(true);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      alert("Unable to load products: " + error.message);
      setProducts([]);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  }

  async function fetchInquiries() {
  const { data, error } = await supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Inquiry fetching error:", error);
    alert("Unable to load inquiries: " + error.message);
    return;
  }

  setInquiries(data || []);
}

  // =====================================
  // ADD PRODUCT
  // =====================================

  function openAddForm() {
    setEditingProduct(null);
    setFormData({ ...emptyForm });
    setShowProductForm(true);
  }

  // =====================================
  // EDIT PRODUCT
  // =====================================

  function openEditForm(product) {
    setEditingProduct(product);

    setFormData({
      product_name: product.name || "",
      cas_number: product.cas_number || "",
      minimum_order: product.minimum_order || "",
      color: product.color || "",
      package_size: product.package_size || "",
      packaging_type: product.packaging_type || "",
    });

    setShowProductForm(true);
  }

  // =====================================
  // HANDLE INPUT CHANGES
  // =====================================

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // =====================================
  // SAVE / UPDATE PRODUCT
  // =====================================

  async function handleSubmit(e) {
    e.preventDefault();

    if (saving) return;

    const requiredFields = [
      "product_name",
      "cas_number",
      "minimum_order",
      "color",
      "package_size",
      "packaging_type",
    ];

    const hasEmptyField = requiredFields.some(
      (field) => !formData[field].trim()
    );

    if (hasEmptyField) {
      alert("Please fill in all six product fields.");
      return;
    }

    setSaving(true);

    try {
      // Database uses 'name' instead of 'product_name'
      const productData = {
        name: formData.product_name.trim(),
        cas_number: formData.cas_number.trim(),
        minimum_order: formData.minimum_order.trim(),
        color: formData.color.trim(),
        package_size: formData.package_size.trim(),
        packaging_type: formData.packaging_type.trim(),
      };

      let result;

      if (editingProduct) {
        result = await supabase
          .from("products")
          .update(productData)
          .eq("id", editingProduct.id);
      } else {
        result = await supabase
          .from("products")
          .insert([productData]);
      }

      if (result.error) {
        throw result.error;
      }

      alert(
        editingProduct
          ? "Product updated successfully!"
          : "Product added successfully!"
      );

      setShowProductForm(false);
      setEditingProduct(null);
      setFormData({ ...emptyForm });

      await fetchProducts();
    } catch (error) {
      console.error("Product save error:", error);

      alert("Unable to save product: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  // =====================================
  // DELETE PRODUCT
  // =====================================

  async function deleteProduct(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Unable to delete product: " + error.message);
      return;
    }

    alert("Product deleted successfully!");

    await fetchProducts();
  }

  // =====================================
  // LOGOUT
  // =====================================

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Logout failed: " + error.message);
      return;
    }

    window.location.href = "/admin/login";
  }

  // =====================================
  // SEARCH PRODUCTS
  // =====================================

  const filteredProducts = products.filter((product) =>
    (product.name || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // =====================================
  // DASHBOARD UI
  // =====================================

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="admin-logo">
          <h2>DIVINE PHARMA</h2>
          <span>Admin Panel</span>
        </div>

        <nav className="admin-nav">

          <button
            className={activeTab === "overview" ? "active" : ""}
            onClick={() => setActiveTab("overview")}
          >
            Dashboard
          </button>

          <button
            className={activeTab === "products" ? "active" : ""}
            onClick={() => setActiveTab("products")}
          >
            Products
          </button>

          <button
            className={activeTab === "inquiries" ? "active" : ""}
            onClick={() => setActiveTab("inquiries")}
          >
            Inquiries
          </button>

        </nav>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">

        <header className="admin-header">

          <div>
            <h1>
              {activeTab === "overview" && "Dashboard Overview"}
              {activeTab === "products" && "Product Management"}
              {activeTab === "inquiries" && "Customer Inquiries"}
            </h1>

            <p>
              Welcome to Divine Pharma Administration
            </p>
          </div>

        </header>

        {/* DASHBOARD OVERVIEW */}

        {activeTab === "overview" && (

          <section className="dashboard-content">

            <div className="stats-grid">

              <div className="stat-card">
                <h3>Total Products</h3>
                <h2>{products.length}</h2>
              </div>

              <div className="stat-card">
                <h3>Total Inquiries</h3>
                <h2>{inquiries.length}</h2>
              </div>

            </div>

            <div className="dashboard-welcome">

              <h2>Welcome to Divine Pharma</h2>

              <p>
                Manage your pharmaceutical products and customer
                inquiries from one place.
              </p>

            </div>

          </section>

        )}

        {/* PRODUCTS */}

        {activeTab === "products" && (

          <section className="products-section">

            <div className="section-toolbar">

              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <button
                className="primary-button"
                onClick={openAddForm}
              >
                + Add Product
              </button>

            </div>

            {loading ? (

              <p>Loading products...</p>

            ) : (

              <div className="table-container">

                <table className="admin-table">

                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>CAS No</th>
                      <th>Minimum Order</th>
                      <th>Color</th>
                      <th>Package Size</th>
                      <th>Packaging Type</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredProducts.length > 0 ? (

                      filteredProducts.map((product) => (

                        <tr key={product.id}>

                          <td>{product.name}</td>

                          <td>{product.cas_number}</td>

                          <td>{product.minimum_order}</td>

                          <td>{product.color}</td>

                          <td>{product.package_size}</td>

                          <td>{product.packaging_type}</td>

                          <td className="action-buttons">

                            <button
                              className="edit-button"
                              onClick={() => openEditForm(product)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-button"
                              onClick={() => deleteProduct(product.id)}
                            >
                              Delete
                            </button>

                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>
                        <td colSpan="7">
                          No products found.
                        </td>
                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            )}

          </section>

        )}

        {/* CUSTOMER INQUIRIES */}

        {activeTab === "inquiries" && (

          <section className="inquiries-section">

            <div className="table-container">

              <table className="admin-table">

                <thead>
                  <tr>
                    {inquiries.length > 0 &&
                      Object.keys(inquiries[0]).map((key) => (
                        <th key={key}>
                          {key.replace(/_/g, " ")}
                        </th>
                      ))}
                  </tr>
                </thead>

                <tbody>

                  {inquiries.length > 0 ? (

                    inquiries.map((inquiry) => (

                      <tr key={inquiry.id}>

                        {Object.entries(inquiry).map(([key, value]) => (

                          <td key={key}>
                            {value === null ? "-" : String(value)}
                          </td>

                        ))}

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td>No inquiries available.</td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </section>

        )}

      </main>

      {/* ADD / EDIT PRODUCT MODAL */}

      {showProductForm && (

        <div className="modal-overlay">

          <div className="product-modal">

            <div className="modal-header">

              <h2>
                {editingProduct
                  ? "Edit Product"
                  : "Add New Product"}
              </h2>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowProductForm(false)}
              >
                ×
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              {/* PRODUCT NAME */}

              <div className="form-group">

                <label>Product Name *</label>

                <input
                  type="text"
                  name="product_name"
                  placeholder="Enter product name"
                  value={formData.product_name}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* CAS NUMBER */}

              <div className="form-group">

                <label>CAS No *</label>

                <input
                  type="text"
                  name="cas_number"
                  placeholder="Enter CAS number"
                  value={formData.cas_number}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* MINIMUM ORDER */}

              <div className="form-group">

                <label>Minimum Order *</label>

                <input
                  type="text"
                  name="minimum_order"
                  placeholder="Example: 25 KG"
                  value={formData.minimum_order}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* COLOR */}

              <div className="form-group">

                <label>Color *</label>

                <input
                  type="text"
                  name="color"
                  placeholder="Enter product color"
                  value={formData.color}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* PACKAGE SIZE */}

              <div className="form-group">

                <label>Package Size *</label>

                <input
                  type="text"
                  name="package_size"
                  placeholder="Example: 25 KG / 50 KG"
                  value={formData.package_size}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* PACKAGING TYPE */}

              <div className="form-group">

                <label>Packaging Type *</label>

                <input
                  type="text"
                  name="packaging_type"
                  placeholder="Example: HDPE Drum"
                  value={formData.packaging_type}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* FORM ACTIONS */}

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowProductForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingProduct
                      ? "Update Product"
                      : "Save Product"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}
