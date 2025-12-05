import React, { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  EyeOff,
  Check,
  X,
  FileUp,
  FileDown,
} from "lucide-react";

import {
  fetchMenuItems,
  fetchCategories,
  fetchCategoryById,
} from "../../service/menuItemsService";

// ================================
// MODAL FORM
// ================================
const MenuFormModal = ({ item, onClose, onSubmit }) => {
  const [formData, setFormData] = useState(
    item || { name: "", price: 0, description: "", categoryId: "" }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "price" ? Number(value) : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="modal fade show d-block" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow-lg rounded-3">
          <div className="modal-header">
            <h5 className="modal-title">
              {item ? "Cập nhật món" : "Thêm món mới"}
            </h5>
            <button className="btn btn-light" onClick={onClose}>
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <input
                className="form-control mb-3"
                placeholder="Tên món"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <textarea
                className="form-control mb-3"
                placeholder="Mô tả"
                rows="3"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
              <input
                type="number"
                className="form-control mb-3"
                placeholder="Giá"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
              />
              <input
                className="form-control mb-3"
                placeholder="Category ID"
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Hủy
              </button>
              <button className="btn btn-primary">
                {item ? "Cập nhật" : "Thêm mới"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// ================================
// MAIN COMPONENT
// ================================
const AdminMenuItems = () => {
  const [items, setItems] = useState([]);

  const [categories, setCategories] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ============================
  // PAGINATION STATE
  // ============================
  const [pagination, setPagination] = useState({
    pageNumber: 0,
    pageSize: 10,
    totalPage: 0,
  });

  // ============================
  // FILTER STATE
  // ============================
  const [filters, setFilters] = useState({
    keyword: "",
    categoryId: "",
    minPrice: "",
    maxPrice: "",
  });

  // LOAD CATEGORIES 1 lần
  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  // AUTO LOAD MENU ITEMS khi filter hoặc pagination thay đổi
  useEffect(() => {
    loadMenuItems();
  }, [filters, pagination.pageNumber, pagination.pageSize]);

  const loadMenuItems = async () => {
    const data = await fetchMenuItems({
      ...filters,
      pageNumber: pagination.pageNumber,
      pageSize: pagination.pageSize,
    });

    const list = data.content || [];

    const withCategoryName = await Promise.all(
      list.map(async (item) => {
        const cat = await fetchCategoryById(item.categoryId);
        return {
          ...item,
          categoryName: cat?.name || "",
        };
      })
    );

    setItems(withCategoryName);
    setPagination((prev) => ({
      ...prev,
      totalPage: data.totalPage || 0,
    }));
  };

  // ============================
  // CHANGE PAGE
  // ============================
  const changePage = (newPage) => {
    if (newPage < 0 || newPage >= pagination.totalPage) return;
    setPagination({ ...pagination, pageNumber: newPage });
  };

  // ============================
  // RENDER PAGE NUMBERS
  // ============================
  const renderPageNumbers = () => {
    const pages = [];
    for (let i = 0; i < pagination.totalPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => changePage(i)}
          className={`btn mx-1 ${
            pagination.pageNumber === i ? "btn-primary" : "btn-outline-primary"
          }`}
        >
          {i + 1}
        </button>
      );
    }
    return pages;
  };

  return (
    <div className="container-fluid py-4">
      <h2 className="fw-bold mb-4">Quản lý Menu Items</h2>

      {/* FILTER */}
      <div className="card p-3 mb-4 shadow-sm">
        <div className="row g-3">
          {/* Keyword */}
          <div className="col-3">
            <div className="input-group">
              <span className="input-group-text bg-light">
                <Search size={16} />
              </span>
              <input
                className="form-control"
                placeholder="Tìm món..."
                value={filters.keyword}
                onChange={(e) =>
                  setFilters({ ...filters, keyword: e.target.value })
                }
              />
            </div>
          </div>

          {/* Category */}
          <div className="col-2">
            <select
              className="form-select"
              value={filters.categoryId}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  categoryId: e.target.value || "",
                })
              }
            >
              <option value="">Tất cả danh mục</option>
              {categories.map((c) => (
                <option key={c.categoryId} value={c.categoryId}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Min */}
          <div className="col-2">
            <input
              type="number"
              className="form-control"
              placeholder="Giá thấp nhất"
              value={filters.minPrice}
              onChange={(e) =>
                setFilters({ ...filters, minPrice: e.target.value })
              }
            />
          </div>

          {/* Max */}
          <div className="col-2">
            <input
              type="number"
              className="form-control"
              placeholder="Giá cao nhất"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters({ ...filters, maxPrice: e.target.value })
              }
            />
          </div>

          {/* Page Size */}
          <div className="col-2">
            <select
              className="form-select"
              value={pagination.pageSize}
              onChange={(e) =>
                setPagination({
                  ...pagination,
                  pageSize: Number(e.target.value),
                  pageNumber: 0,
                })
              }
            >
              <option value="5">5 / trang</option>
              <option value="10">10 / trang</option>
              <option value="20">20 / trang</option>
              <option value="50">50 / trang</option>
            </select>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="card shadow-sm">
        <table className="table table-hover">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Ảnh</th>
              <th>Tên món</th>
              <th>Giá</th>
              <th>Danh mục</th>
              <th>Trạng thái</th>
              <th className="text-end">Thao tác</th>
            </tr>
          </thead>

          <tbody>
            {items.length ? (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>
                    <img
                      src={item.images?.[0]?.imageUrl}
                      style={{
                        width: 45,
                        height: 45,
                        borderRadius: 5,
                        objectFit: "cover",
                        border: "1px solid #ddd",
                      }}
                    />
                  </td>

                  <td>{item.name}</td>

                  <td className="text-success fw-semibold">
                    {item.price.toLocaleString("vi-VN")}₫
                  </td>

                  <td>{item.categoryName}</td>

                  <td>
                    <span
                      className={`badge ${
                        item.isHidden ? "bg-danger" : "bg-success"
                      }`}
                    >
                      {item.isHidden ? "Đã ẩn" : "Hiển thị"}
                    </span>
                  </td>

                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => {
                        setEditingItem(item);
                        setIsModalOpen(true);
                      }}
                    >
                      <Edit size={16} />
                    </button>

                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        setItems((prev) =>
                          prev.map((i) =>
                            i.id === item.id
                              ? { ...i, isHidden: !i.isHidden }
                              : i
                          )
                        )
                      }
                    >
                      {item.isHidden ? (
                        <Check size={16} />
                      ) : (
                        <EyeOff size={16} />
                      )}
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() =>
                        setItems((prev) => prev.filter((i) => i.id !== item.id))
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-4 text-muted">
                  Không có dữ liệu phù hợp
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="d-flex justify-content-center mt-3">
        {/* PREV */}
        <button
          className="btn btn-outline-primary mx-1"
          onClick={() => changePage(pagination.pageNumber - 1)}
          disabled={pagination.pageNumber === 0}
        >
          Prev
        </button>

        {/* PAGE NUMBERS */}
        {renderPageNumbers()}

        {/* NEXT */}
        <button
          className="btn btn-outline-primary mx-1"
          onClick={() => changePage(pagination.pageNumber + 1)}
          disabled={pagination.pageNumber + 1 >= pagination.totalPage}
        >
          Next
        </button>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <MenuFormModal
          item={editingItem}
          onSubmit={() => {}}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminMenuItems;
