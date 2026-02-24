import { useState } from "react";
import { Calendar, Users } from "lucide-react";
import SingleShiftForm from "../../components/common/SingleShiftForm";
import BulkShiftForm from "../../components/common/BulkShiftForm";
import GroupShiftForm from "../../components/common/GroupShiftForm";
import AIChatAssistant from "../../components/common/AIChatAssistant";

const ShiftManagement = () => {
  const [activeTab, setActiveTab] = useState("single");
  const [message, setMessage] = useState({ type: "", text: "" });
const [openAI, setOpenAI] = useState(false);
  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: "24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
            borderRadius: "16px",
            padding: "32px",
            marginBottom: "24px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "white" }}>
            <Calendar size={32} />
            <div>
              <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "700" }}>
                Quản lý lịch làm việc
              </h1>
              <p style={{ margin: "4px 0 0 0", fontSize: "14px", opacity: 0.9 }}>
                Phân công ca làm việc cho nhân viên
              </p>
            </div>
          </div>
        </div>

        {/* Message Alert */}
        {message.text && (
          <div
            style={{
              padding: "16px",
              borderRadius: "12px",
              marginBottom: "24px",
              background: message.type === "success" ? "#d1fae5" : "#fee2e2",
              color: message.type === "success" ? "#065f46" : "#991b1b",
              border: `1px solid ${message.type === "success" ? "#10b981" : "#ef4444"}`,
            }}
          >
            {message.text}
          </div>
        )}

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "24px",
            borderBottom: "2px solid #e2e8f0",
          }}
        >
          {[
            { key: "single", label: "Phân ca đơn lẻ", icon: Users },
            { key: "bulk", label: "Phân ca hàng loạt", icon: Users },
            { key: "group", label: "Tạo nhóm ca", icon: Users },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: "12px 24px",
                background: activeTab === tab.key ? "white" : "transparent",
                border: "none",
                borderBottom:
                  activeTab === tab.key ? "3px solid #10b981" : "3px solid transparent",
                color: activeTab === tab.key ? "#0f172a" : "#64748b",
                fontWeight: activeTab === tab.key ? "600" : "500",
                cursor: "pointer",
                fontSize: "14px",
                display: "flex",  
                alignItems: "center",
                gap: "8px", 
                marginBottom: "-2px",
              }}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "single" && <SingleShiftForm showMessage={showMessage} />}
        {activeTab === "bulk" && <BulkShiftForm showMessage={showMessage} />}
        {activeTab === "group" && <GroupShiftForm showMessage={showMessage} />}
      </div>
      {/* ICON AI */}
      <button
        onClick={() => setOpenAI(true)}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "#10b981",
          color: "#fff",
          fontSize: 24,
          border: "none",
          zIndex: 1000
        }}
      >
        🤖
      </button>

      {/* MODAL AI */}
      {openAI && <AIChatAssistant onClose={() => setOpenAI(false)} />}
    </div>
  );
};

export default ShiftManagement;