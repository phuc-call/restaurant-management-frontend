import { useEffect, useState } from "react";
import { Edit, Trash2, X, FileUp, FileDown, Plus } from "lucide-react";
import { getCurrentUser } from "../../auth.js";
import { LayoutGrid } from "lucide-react";



import {
  fetchMenuItems,
  fetchCategories,
  fetchCategoryById,
  fetchDeleteMenuItem,
} from "../../service/menuItemsService";

import MenuFilter from "../../components/common/MenuFilter";
import MenuPagination from "../../components/common/MenuPagination";
import MenuItemForm from "../../layouts/dashboard/MenuItemForm";
import MenuImportModal from "./MenuImportModal.jsx";
import PageWrapper from "../../components/common/PageWrapper.jsx";
import CONFIG from "../../config.js";
import { Modal, Button, Spinner } from "react-bootstrap";
const AdminMenuItems = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
const [loading, setLoading] = useState(true);

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    getCurrentUser().then((user) => {
      setIsAdmin(user?.roleNames?.includes("ADMIN"));
    });
  }, []);


  const [filters, setFilters] = useState({
    keyword: "",
    categoryId: "",
    minPrice: "",
    maxPrice: "",
  });

  const [pagination, setPagination] = useState({
    pageNumber: 0,
    pageSize: 10,
    totalPage: 0,
  });

  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);

  /* =========================
     LOAD MENU ITEMS (ĐẶT TRƯỚC useEffect)
     ========================= */
  const loadMenuItems = async () => {
    const data = await fetchMenuItems({
      ...filters,
      pageNumber: pagination.pageNumber,
      pageSize: pagination.pageSize,
    });

    const withCategoryName = await Promise.all(
      (data.content || []).map(async (item) => {
        const cat = await fetchCategoryById(item.categoryId);
        return { ...item, categoryName: cat?.name || "" };
      })
    );

    setItems(withCategoryName);
    setPagination((prev) => ({
      ...prev,
      totalPage: data.totalPage || 0,
    }));
  };

  /* =========================
     EFFECTS
     ========================= */
  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    loadMenuItems();
  }, [filters, pagination.pageNumber, pagination.pageSize]);

  /* =========================
     DELETE
     ========================= */
  const handleDelete = async (id) => {
    if (!id) return alert("ID không hợp lệ!");
    if (!window.confirm("Bạn có chắc muốn xóa món này?")) return;

    try {
      await fetchDeleteMenuItem(id);
      alert("Xóa thành công");
      loadMenuItems();
    } catch {
      alert("Không thể xóa!");
    }
  };

  /* =========================
     EXPORT CSV
     ========================= */
  const exportCSV = () => {
    const headers = "ID,Name,Price,Category\n";
    const rows = items
      .map(
        (item) =>
          `${item.id},"${item.name}",${item.price},"${item.categoryName}"`
      )
      .join("\n");

    const blob = new Blob([headers + rows], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "menu-items.csv";
    a.click();
  };



return (
  <PageWrapper
    icon={LayoutGrid}
    title="Quản lý menu món ăn"
    subtitle="Danh sách và trạng thái menu món ăn"
  >
    {/* ================= IMPORT MODAL ================= */}
    {isImportOpen && (
      <MenuImportModal
        onClose={() => setIsImportOpen(false)}
        onSuccess={loadMenuItems}
      />
    )}

    {/* ================= UPDATE MODAL ================= */}
    {isModalOpen && (
      <MenuItemForm
        item={editingItem}
        onClose={() => setIsModalOpen(false)}
        reload={loadMenuItems}
      />
    )}

    {/* ================= MAIN UI ================= */}
    <div className="container-fluid py-4">
      <h2 className="fw-bold mb-4">Quản lý Menu Items</h2>

      {/* FILTER */}
      <div className="card p-3 mb-4 shadow-sm">
        <MenuFilter
          keyword={filters.keyword}
          setKeyword={(v) => setFilters({ ...filters, keyword: v })}
          categoryId={filters.categoryId}
          setCategoryId={(v) => setFilters({ ...filters, categoryId: v })}
          categories={categories}
          minPrice={filters.minPrice}
          setMinPrice={(v) => setFilters({ ...filters, minPrice: v })}
          maxPrice={filters.maxPrice}
          setMaxPrice={(v) => setFilters({ ...filters, maxPrice: v })}
          hideSort
          setPageNumber={(v) =>
            setPagination({ ...pagination, pageNumber: v })
          }
        />

        {/* TOOLBAR */}
        <div className="d-flex justify-content-between mt-3">
          <select
            className="form-select w-auto"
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

          {isAdmin && (
            <div className="d-flex gap-2">
              <button
                className="btn btn-success"
                onClick={() => setIsImportOpen(true)}
              >
                <FileUp size={18} className="me-1" /> Import
              </button>

              <button
                className="btn btn-info text-white"
                onClick={exportCSV}
              >
                <FileDown size={18} className="me-1" /> Export
              </button>

              <button
                className="btn btn-primary"
                onClick={() => {
                  setEditingItem(null);
                  setIsModalOpen(true);
                }}
              >
                <Plus size={18} className="me-1" /> Thêm món
              </button>
            </div>
          )}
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
              {isAdmin && <th className="text-end">Thao tác</th>}
            </tr>
          </thead>

          <tbody>
            {items.length ? (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>
                    <img
                      src={
                        item.images?.[0]?.imageUrl
                          ? `${CONFIG.API_IMAGE_URL}${item.images[0].imageUrl}`
                          : "/default-food.png"
                      }
                      style={{
                        width: 45,
                        height: 45,
                        borderRadius: 5,
                        objectFit: "cover",
                      }}
                    />
                  </td>
                  <td>{item.name}</td>
                  <td className="text-success fw-semibold">
                    {item.price.toLocaleString("vi-VN")}₫
                  </td>
                  <td>{item.categoryName}</td>

                  {isAdmin && (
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
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="text-center py-4 text-muted">
                  Không có dữ liệu
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-center mt-3">
        <MenuPagination
          pageNumber={pagination.pageNumber}
          setPageNumber={(v) =>
            setPagination({ ...pagination, pageNumber: v })
          }
          totalPage={pagination.totalPage}
        />
      </div>
    </div>
  </PageWrapper>
);
}

export default AdminMenuItems;
