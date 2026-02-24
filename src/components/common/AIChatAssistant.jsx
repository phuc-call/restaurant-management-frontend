import { useEffect, useState, useRef } from "react";
import { Bot, Send, X, MessageSquare } from "lucide-react";
import {
  getChatSessions,
  getChatSessionDetail,
  askScheduleAI
} from "../../service/aiChatApi";

/* =======================
   STYLE (KHAI BÁO CÙNG FILE)
   ======================= */
const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 3000
};

const container = {
  width: 1000,
  height: "80vh",
  background: "#fff",
  borderRadius: 16,
  display: "flex",
  overflow: "hidden",
  boxShadow: "0 20px 60px rgba(0,0,0,.3)"
};

const sidebar = {
  width: 280,
  borderRight: "1px solid #e5e7eb",
  background: "#f8fafc",
  display: "flex",
  flexDirection: "column"
};

const sidebarHeader = {
  padding: 16,
  fontWeight: 600,
  display: "flex",
  gap: 8,
  alignItems: "center",
  borderBottom: "1px solid #e5e7eb"
};

const sidebarList = {
  flex: 1,
  overflowY: "auto",
  padding: 12
};

const sessionItem = {
  padding: 12,
  borderRadius: 10,
  marginBottom: 8,
  cursor: "pointer",
  fontSize: 14,
  background: "#fff",
  boxShadow: "0 1px 3px rgba(0,0,0,.1)"
};

const chat = {
  flex: 1,
  display: "flex",
  flexDirection: "column"
};

const chatHeader = {
  padding: 16,
  background: "linear-gradient(135deg,#10b981,#06b6d4)",
  color: "#fff",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const closeBtn = {
  background: "transparent",
  border: "none",
  color: "#fff",
  cursor: "pointer"
};

const chatBody = {
  flex: 1,
  padding: 16,
  overflowY: "auto",
  background: "#f1f5f9"
};

const userRow = {
  display: "flex",
  justifyContent: "flex-end"
};

const aiRow = {
  display: "flex",
  justifyContent: "flex-start"
};

const userBubble = {
  background: "linear-gradient(135deg,#10b981,#06b6d4)",
  color: "#fff",
  padding: "10px 14px",
  borderRadius: 14,
  maxWidth: "70%",
  marginBottom: 10,
  whiteSpace: "pre-wrap"
};

const aiBubble = {
  background: "#fff",
  padding: "10px 14px",
  borderRadius: 14,
  maxWidth: "70%",
  marginBottom: 16,
  border: "1px solid #e5e7eb",
  whiteSpace: "pre-wrap",
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
  overflowWrap: "anywhere",
  lineHeight: 1.6
};

const chatInput = {
  padding: 16,
  borderTop: "1px solid #e5e7eb",
  display: "flex",
  gap: 10
};

const inputBox = {
  flex: 1,
  padding: 12,
  borderRadius: 10,
  border: "1px solid #e5e7eb",
  fontSize: 14
};

const sendBtn = {
  padding: "0 16px",
  borderRadius: 10,
  background: "#10b981",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: 6
};


const AIChatAssistant = ({ onClose }) => {
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  const answerRef = useRef("");
  const [isLoading, setIsLoading] = useState(false);



  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const loadSessions = async () => {
    const res = await getChatSessions();
    setSessions(res.data);
  };

  const typingDots = {
    display: "inline-block",
    fontSize: 18,
    letterSpacing: 2
  };

  const dotAnimation = `
@keyframes blink {
  0% { opacity: .2; }
  20% { opacity: 1; }
  100% { opacity: .2; }
}
`;


  const loadSessionDetail = async (sessionId) => {
    setActiveSession(sessionId);
    const res = await getChatSessionDetail(sessionId);
    setMessages(res.data.chatMessageDTOS);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const sessionId = activeSession || "admin";
    const question = input;

    setIsLoading(true); // ✅ BẮT ĐẦU LOADING

    setMessages(prev => [...prev, { question, answer: "" }]);
    setInput("");

    try {
      const res = await askScheduleAI(
        sessionId,
        { question, from: "2026-01-22", to: "2026-01-22" }
      );

      setMessages(prev => {
        const copy = [...prev];
        copy[copy.length - 1].answer = res.data;
        return copy;
      });
    } finally {
      setIsLoading(false); // ✅ KẾT THÚC LOADING
    }

    await loadSessions();
  };

 const TypingIndicator = () => (
  <>
    <style>
      {`
        @keyframes typingBounce {
          0%, 60%, 100% {
            transform: translateY(0);
          }
          30% {
            transform: translateY(-10px);
          }
        }
      `}
    </style>
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 14px',
      backgroundColor: '#fff',
      borderRadius: 14,
      width: 'fit-content',
      border: '1px solid #e5e7eb'
    }}>
      <span style={{
        fontSize: 14,
        color: '#10b981',
        marginRight: 4,
        fontWeight: 500
      }}>
        Đang trả lời
      </span>
      <div style={{
        display: 'flex',
        gap: 4,
        alignItems: 'flex-end',
        height: 20
      }}>
        {[0, 0.15, 0.3].map((delay, i) => (
          <span
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#10b981',
              animation: 'typingBounce 1s infinite ease-in-out',
              animationDelay: `${delay}s`,
              display: 'inline-block'
            }}
          />
        ))}
      </div>
    </div>
  </>
);

  useEffect(() => {
    loadSessions();
  }, []);

  return (
    <div style={overlay}>
      <div style={container}>
        {/* SIDEBAR */}
        <aside style={sidebar}>
          <div style={sidebarHeader}>
            <MessageSquare size={18} />
            Lịch sử chat
          </div>

          <div style={sidebarList}>
            {sessions.map((s, i) => (
              <div
                key={i}
                style={{
                  ...sessionItem,
                  background:
                    activeSession === s.question
                      ? "linear-gradient(135deg,#10b981,#06b6d4)"
                      : "#fff",
                  color: activeSession === s.question ? "#fff" : "#000"
                }}
                onClick={() => loadSessionDetail(s.question)}
              >
                {s.question}
              </div>
            ))}
          </div>
        </aside>

        {/* CHAT */}
        <section style={chat}>
          <header style={chatHeader}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Bot size={20} />
              Trợ lý AI lịch làm việc
            </div>
            <button onClick={onClose} style={closeBtn}>
              <X size={18} />
            </button>
          </header>

          <main style={chatBody}>
            {messages.map((m, i) => (
              <div key={i}>
                <div style={userRow}>
                  <div style={userBubble}>{m.question}</div>
                </div>
                <div style={aiRow}>
                  <div style={aiBubble}>
                    {m.answer ? (
                      m.answer
                    ) : (
                      isLoading && i === messages.length - 1 && <TypingIndicator />
                    )}
                  </div>
                </div>


              </div>
            ))}
            <div ref={messagesEndRef} />
          </main>

          <footer style={chatInput}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Nhập câu hỏi..."
              style={inputBox}
            />
            <button onClick={sendMessage} disabled={!input.trim()} style={sendBtn}>
              <Send size={16} />
              Gửi
            </button>
          </footer>
        </section>
      </div>
    </div>
  );
}
export default AIChatAssistant;
