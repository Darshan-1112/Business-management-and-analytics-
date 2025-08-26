import React, { useState, useEffect } from "react";
import axios from "axios";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    desc: "",
    stock_quantity: "",
    low_stock_threshold: "",
    supplier: "",
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortType, setSortType] = useState("name");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/products/")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("There was an error fetching the products!", error);
      });
  }, []);

  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortType === "name") return a.name.localeCompare(b.name);
      if (sortType === "price") return a.price - b.price;
      return 0;
    });

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.desc) {
      setError("Please fill in all fields");
      return;
    }

    const productToAdd = {
      ...newProduct,
      price: parseFloat(newProduct.price),
      stock_quantity: parseInt(newProduct.stock_quantity || 0, 10),
      low_stock_threshold: parseInt(newProduct.low_stock_threshold || 10, 10),
    };

    axios
      .post("http://127.0.0.1:8000/api/products/", productToAdd)
      .then((response) => {
        setProducts([...products, response.data]);
        setNewProduct({ name: "", price: "", desc: "", stock_quantity: "", low_stock_threshold: "", supplier: "" });
        setShowAddForm(false);
        setError("");
      })
      .catch((error) => {
        console.error("There was an error adding the product!", error);
        const serverMessage = error?.response?.data ? JSON.stringify(error.response.data) : "Failed to add product";
        setError(serverMessage);
      });
  };

  const handleUpdateProduct = (id) => {
    if (!editingProduct.name || !editingProduct.price || !editingProduct.desc) {
      setError("Please fill in all fields");
      return;
    }

    axios
      .put(`http://127.0.0.1:8000/api/products/${id}/`, {
        ...editingProduct,
        price: parseFloat(editingProduct.price),
        stock_quantity: parseInt(editingProduct.stock_quantity || 0, 10),
        low_stock_threshold: parseInt(editingProduct.low_stock_threshold || 10, 10),
      })
      .then((response) => {
        const updatedProducts = products.map((product) =>
          product.id === id ? response.data : product
        );
        setProducts(updatedProducts);
        setEditingProduct(null);
        setError("");
      })
      .catch((error) => {
        console.error("There was an error updating the product!", error);
      });
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axios
        .delete(`http://127.0.0.1:8000/api/products/${id}/`)
        .then(() => {
          setProducts(products.filter((product) => product.id !== id));
        })
        .catch((error) => {
          console.error("There was an error deleting the product!", error);
        });
    }
  };

  return (
    <div className="container mt-5">
      <div className="animate-fade-in-up">
        <h1 className="text-center gradient-text mb-3">Product Management</h1>
        <p className="text-center text-secondary mb-5">Manage your inventory, track stock levels, and monitor product performance.</p>

        <div className="row mt-4">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <select
              className="form-control"
              value={sortType}
              onChange={(e) => setSortType(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
            </select>
          </div>
        </div>

        <div className="text-center mt-4 mb-5">
          <button
            className="btn btn-primary btn-lg"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? "Close Form" : "➕ Add Product"}
          </button>
        </div>

        {showAddForm && (
          <div className="mt-4 animate-fade-in-up">
            <div className="card">
              <div className="card-header">
                <h2 className="mb-0">➕ Add New Product</h2>
              </div>
              <div className="card-body">
                <form>
                  {error && <div className="alert alert-danger">{error}</div>}
                  <div className="form-group">
                    <label>Name:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newProduct.name}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Price:</label>
                    <input
                      type="number"
                      className="form-control"
                      value={newProduct.price}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, price: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>description:</label>
                    <textarea
                      className="form-control"
                      value={newProduct.desc}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, desc: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Stock Quantity:</label>
                    <input
                      type="number"
                      className="form-control"
                      value={newProduct.stock_quantity}
                      onChange={(e) => setNewProduct({ ...newProduct, stock_quantity: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Low Stock Threshold:</label>
                    <input
                      type="number"
                      className="form-control"
                      value={newProduct.low_stock_threshold}
                      onChange={(e) => setNewProduct({ ...newProduct, low_stock_threshold: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Supplier:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newProduct.supplier}
                      onChange={(e) => setNewProduct({ ...newProduct, supplier: e.target.value })}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={handleAddProduct}
                  >
                    ✅ Add Product
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 animate-fade-in-up">
          <h2 className="gradient-text mb-4">📦 Product Inventory</h2>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentProducts.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>₹{product.price}</td>
                    <td>
                      {product.desc}
                      {Number(product.stock_quantity) <= Number(product.low_stock_threshold) && (
                        <span className="badge bg-warning text-dark ms-2">Low Stock</span>
                      )}
                    </td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm mx-1"
                        onClick={() => setEditingProduct(product)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination justify-content-center mt-4">
            {[...Array(totalPages).keys()].map((number) => (
              <button
                key={number + 1}
                className={`btn ${
                  currentPage === number + 1 ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setCurrentPage(number + 1)}
              >
                {number + 1}
              </button>
            ))}
          </div>
        </div>

        {editingProduct && (
          <div className="mt-4 animate-fade-in-up">
            <div className="card">
              <div className="card-header">
                <h2 className="mb-0">✏️ Edit Product</h2>
              </div>
              <div className="card-body">
                <form>
                  {error && <div className="alert alert-danger">{error}</div>}
                  <div className="form-group">
                    <label>Name:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingProduct.name}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Price:</label>
                    <input
                      type="number"
                      className="form-control"
                      value={editingProduct.price}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, price: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>desc:</label>
                    <textarea
                      className="form-control"
                      value={editingProduct.desc}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          desc: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Stock Quantity:</label>
                    <input
                      type="number"
                      className="form-control"
                      value={editingProduct.stock_quantity}
                      onChange={(e) => setEditingProduct({ ...editingProduct, stock_quantity: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Low Stock Threshold:</label>
                    <input
                      type="number"
                      className="form-control"
                      value={editingProduct.low_stock_threshold}
                      onChange={(e) => setEditingProduct({ ...editingProduct, low_stock_threshold: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Supplier:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingProduct.supplier}
                      onChange={(e) => setEditingProduct({ ...editingProduct, supplier: e.target.value })}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-success me-2"
                    onClick={() => handleUpdateProduct(editingProduct.id)}
                  >
                    ✅ Update Product
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setEditingProduct(null)}
                  >
                    ❌ Cancel
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;






