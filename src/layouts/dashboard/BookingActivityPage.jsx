import { useEffect, useState } from "react";
import PageWrapper from "../../components/common/PageWrapper";
import {
  getActivityLogs,
  getActivityLogDetail,
  deleteActivityLog,
  deleteLogsBefore,
} from "../../service/activityLogService";
import { Clock } from "lucide-react";
import ActivityLogDetailModal from "./ActivityLogDetailModal";

const BookingActivityPage = () => {
  const [data, setData] = useState([]);
  const [pageInfo, setPageInfo] = useState(null);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [beforeDate, setBeforeDate] = useState("");

  const [filters, setFilters] = useState({
    entityType: "BOOKING",
    pageNumber: 0,
    pageSize: 7,
    sortBy: "performedAt",
    sortOrder: "desc",
  });

  const loadData = async () => {
    const res = await getActivityLogs(filters);
    setData(res.content || []);
    setPageInfo(res);
  };

  useEffect(() => {
    loadData();
  }, [filters]);

  const openDetail = async (logId) => {
    const detail = await getActivityLogDetail(logId);
    setSelectedLog(detail);
    setShowDetail(true);
  };

  const handleDelete = async (logId) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa log này?")) return;
    await deleteActivityLog(logId);
    loadData();
  };

  const handleDeleteBefore = async () => {
    if (!beforeDate) return;
    if (!window.confirm("Xóa toàn bộ log trước thời điểm này?")) return;
    await deleteLogsBefore(beforeDate);
    setBeforeDate("");
    loadData();
  };

  return (
    <PageWrapper
      icon={Clock}
      title="Booking Activity History"
      subtitle="Theo dõi toàn bộ lịch sử thao tác booking"
      toolbar={
        <div className="row g-2 align-items-end">
          {/* ACTION */}
          <div className="col-md-3">
            <select
              className="form-select"
              onChange={(e) =>
                setFilters({
                  ...filters,
                  action: e.target.value || null,
                  pageNumber: 0,
                })
              }
            >
              <option value="">All Actions</option>
              <option value="CREATE_BOOKING">Create booking</option>
              <option value="CONFIRM_BOOKING">Confirm booking</option>
              <option value="CHECK_IN_BOOKING">Check-in booking</option>
              <option value="CANCEL_BOOKING">Cancel booking</option>
              <option value="NO_SHOW_BOOKING">No-show booking</option>
              <option value="AVAILABLE_BOOKING">Release table</option>
            </select>
          </div>

          {/* ROLE */}
          <div className="col-md-2">
            <select
              className="form-select"
              onChange={(e) =>
                setFilters({
                  ...filters,
                  performerRole: e.target.value || null,
                  pageNumber: 0,
                })
              }
            >
              <option value="">All Roles</option>
              <option value="ADMIN">ADMIN</option>
              <option value="MANAGER">MANAGER</option>
              <option value="STAFF">STAFF</option>
              <option value="SYSTEM">SYSTEM</option>
            </select>
          </div>

          {/* FROM */}
          <div className="col-md-2">
            <input
              type="datetime-local"
              className="form-control"
              onChange={(e) =>
                setFilters({
                  ...filters,
                  fromDate: e.target.value,
                  pageNumber: 0,
                })
              }
            />
          </div>

          {/* TO */}
          <div className="col-md-2">
            <input
              type="datetime-local"
              className="form-control"
              onChange={(e) =>
                setFilters({
                  ...filters,
                  toDate: e.target.value,
                  pageNumber: 0,
                })
              }
            />
          </div>

          {/* DELETE BEFORE */}
          <div className="col-md-3">
            <input
              type="datetime-local"
              className="form-control mb-1"
              value={beforeDate}
              onChange={(e) => setBeforeDate(e.target.value)}
            />
            <button
              className="btn btn-danger w-100"
              disabled={!beforeDate}
              onClick={handleDeleteBefore}
            >
              Delete logs before
            </button>
          </div>
        </div>
      }
      footer={
        pageInfo && (
          <div className="d-flex justify-content-between align-items-center">
            <span>
              Page {pageInfo.number + 1} / {pageInfo.totalPages}
            </span>
            <div className="btn-group">
              <button
                className="btn btn-outline-secondary"
                disabled={pageInfo.first}
                onClick={() =>
                  setFilters({
                    ...filters,
                    pageNumber: pageInfo.number - 1,
                  })
                }
              >
                Prev
              </button>
              <button
                className="btn btn-outline-secondary"
                disabled={pageInfo.last}
                onClick={() =>
                  setFilters({
                    ...filters,
                    pageNumber: pageInfo.number + 1,
                  })
                }
              >
                Next
              </button>
            </div>
          </div>
        )
      }
    >
      <table className="table table-hover mb-0">
        <thead className="table-light">
          <tr>
            <th>Action</th>
            <th>By</th>
            <th>Role</th>
            <th>Customer</th>
            <th>Note</th>
            <th width="80"></th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">
                No activity found
              </td>
            </tr>
          )}

          {data.map((log) => (
            <tr
              key={log.id}
              style={{ cursor: "pointer" }}
              onClick={() => openDetail(log.id)}
            >
              <td>{log.action}</td>
              <td>{log.performedBy}</td>
              <td>{log.performerRole}</td>
              <td>{log.customerName}</td>
              <td>{log.note}</td>
              <td onClick={(e) => e.stopPropagation()}>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => handleDelete(log.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ActivityLogDetailModal
        show={showDetail}
        data={selectedLog}
        onClose={() => setShowDetail(false)}
      />
    </PageWrapper>
  );
};

export default BookingActivityPage;
