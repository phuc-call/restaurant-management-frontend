import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import {
  fetchCategories,
  updateMenuItem,
} from "../../service/menuItemsService";
import defaultFood from "../../assets/images/default.png";

const MenuItemForm = ({ item, onClose, reload }) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    categoryId: "",
    images: [],
  });

  const [newFiles, setNewFiles] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (item) {
      setForm({
        name: item.name,
        price: item.price,
        description: item.description,
        categoryId: item.categoryId,
        images: item.images || [],
      });
    }
    fetchCategories().then(setCategories);
  }, [item]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await updateMenuItem(item.id, form, newFiles);
      alert("Cập nhật thành công!");
      reload();
      onClose();
    } catch {
      alert("Cập nhật thất bại!");
    }
  };

  return (
    <>
      {/* BACKDROP */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
          zIndex: 999,
        }}
        onClick={onClose}
      />

      {/* MODAL */}
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "480px",
          background: "#fff",
          borderRadius: "12px",
          padding: "20px",
          zIndex: 1000,
        }}
      >
        <div className="d-flex justify-content-between mb-3">
          <h4>Cập nhật Menu Item</h4>
          <button className="btn btn-light" onClick={onClose}>
            <X />
          </button>
        </div>

        {/* NAME */}
        <div className="mb-3">
          <label className="form-label fw-semibold"></label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        {/* PRICE */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Giá</label>
          <input
            type="number"
            className="form-control"
            name="price"
            value={form.price}
            onChange={handleChange}
          />
        </div>

        {/* DESCRIPTION */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Mô tả</label>
          <textarea
            className="form-control"
            name="description"
            rows="3"
            value={form.description}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* CATEGORY */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Danh mục</label>
          <select
            name="categoryId"
            className="form-select"
            value={form.categoryId}
            onChange={handleChange}
          >
            <option value="">-- Chọn danh mục --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* FILE UPLOAD */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Ảnh mới</label>
          <input
            type="file"
            multiple
            className="form-control"
            onChange={(e) => setNewFiles([...e.target.files])}
          />
        </div>

        {/* BUTTONS */}
        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-secondary" onClick={onClose}>
            Hủy
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Lưu thay đổi
          </button>
        </div>
      </div>
    </>
  );
};

export default MenuItemForm;
