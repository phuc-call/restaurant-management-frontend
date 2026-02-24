import React, { useEffect, useState } from "react";
import {
  Card,
  Row,
  Col,
  Badge,
  Form,
  Pagination,
  Spinner,
} from "react-bootstrap";
import { fetchStaffTables, changeTableToOrdering } from "../../service/tableService";


/**
 * Mapping UI cho status
 */
const STATUS_UI = {
  AVAILABLE: { text: "Trống", color: "success" },
  ORDERING: { text: "Đang gọi món", color: "warning" },
  USING: { text: "Đang sử dụng", color: "danger" },
};

/**
 * Danh sách tầng (nhà hàng có 5 tầng)
 * KHÔNG hardcode backend, chỉ dùng làm filter
 */
const FLOORS = [
  { value: "FLOOR_1", label: "Tầng 1" },
  { value: "FLOOR_2", label: "Tầng 2" },
  { value: "FLOOR_3", label: "Tầng 3" },
  { value: "FLOOR_4", label: "Tầng 4" },
  { value: "FLOOR_5", label: "Tầng 5" },
];

const OrderForCustomer = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(false);

  const [pageNumber, setPageNumber] = useState(0);
  const [pageSize] = useState(4);
  const [totalPage, setTotalPage] = useState(0);

  const [status, setStatus] = useState("");
  const [floor, setFloor] = useState("FLOOR_1");
  const [changingTableId, setChangingTableId] = useState(null);




  /**
   * Load tables – KHÔNG reload trang
   */
  const loadTables = async () => {
    setLoading(true);
    try {
      const res = await fetchStaffTables({
        pageNumber,
        pageSize,
        floor,
        status: status || null,
      });

      setTables(res.data.contents || []);
      setTotalPage(res.data.totalPage || 0);
    } catch (error) {
      console.error("Lỗi load tables:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleChangeToOrdering = async (tableId) => {
    try {
      setChangingTableId(tableId);
      await changeTableToOrdering(tableId);

      // chỉ refresh danh sách bàn
      await loadTables();
    } catch (error) {
      console.error("Đổi trạng thái bàn thất bại", error);
      alert("Không thể đổi trạng thái bàn");
    } finally {
      setChangingTableId(null);
    }
  };





  /**
   * Tự load khi:
   * - đổi trang
   * - đổi tầng
   * - đổi trạng thái
   */
  useEffect(() => {
    loadTables();
  }, [pageNumber, status, floor]);

  return (
    <>
      {/* ================= FILTER ================= */}
      <Row className="mb-4 g-3">
        <Col md={3}>
          <Form.Select
            value={floor}
            onChange={(e) => {
              setPageNumber(0);
              setFloor(e.target.value);
            }}
          >
            {FLOORS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col md={3}>
          <Form.Select
            value={status}
            onChange={(e) => {
              setPageNumber(0);
              setStatus(e.target.value);
            }}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="AVAILABLE">Trống</option>
            <option value="ORDERING">Đang gọi món</option>
            <option value="USING">Đang sử dụng</option>
          </Form.Select>
        </Col>
      </Row>

      {/* ================= TABLE LIST ================= */}
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <Row className="g-4">
          {tables.map((table) => {
            const statusUI = STATUS_UI[table.status] || {};
            return (
              <Col xl={3} lg={4} md={6} key={table.tableId}>
                <Card className="shadow-sm h-100 border-0">
                  {/* HEADER */}
                  <Card.Header className="bg-white d-flex justify-content-between align-items-center">
                    <strong>{table.tableName}</strong>
                    <Badge bg={statusUI.color || "secondary"}>
                      {statusUI.text || table.status}
                    </Badge>
                  </Card.Header>

                  {/* BODY */}
                  <Card.Body className="d-flex flex-column justify-content-between">
                    <div>
                      <div className="mb-2">
                        <span className="text-muted small">Số ghế</span>
                        <div className="fw-bold fs-5">{table.seatCount}</div>
                      </div>

                      <div className="text-muted small">
                        Tầng: {floor.replace("FLOOR_", "")}
                      </div>
                    </div>

                    {/* ACTION */}
                    <div className="mt-3">
                      {table.status === "AVAILABLE" && (
                        <button
                          className="btn btn-sm btn-success w-100"
                          disabled={changingTableId === table.tableId}
                          onClick={() => handleChangeToOrdering(table.tableId)}

                        >
                          {changingTableId === table.tableId
                            ? "Đang xử lý..."
                            : "Bắt đầu gọi món"}
                        </button>
                      )}

                      {table.status === "ORDERING" && (
                        <button className="btn btn-sm btn-warning w-100" disabled>
                          Đang gọi món
                        </button>
                      )}


                      {table.status === "USING" && (
                        <button className="btn btn-sm btn-secondary w-100" disabled>
                          Đang sử dụng
                        </button>
                      )}
                    </div>

                  </Card.Body>

                </Card>
              </Col>
            );
          })}

          {!loading && tables.length === 0 && (
            <div className="text-center text-muted py-5">
              Không có bàn phù hợp
            </div>
          )}
        </Row>
      )}

      {/* ================= PAGINATION ================= */}
      {totalPage > 1 && (
        <Pagination className="justify-content-center mt-4">
          {[...Array(totalPage)].map((_, index) => (
            <Pagination.Item
              key={index}
              active={index === pageNumber}
              onClick={() => setPageNumber(index)}
            >
              {index + 1}
            </Pagination.Item>
          ))}
        </Pagination>
      )}


    </>
  );
};

export default OrderForCustomer;
