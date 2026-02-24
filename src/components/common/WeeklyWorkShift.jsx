import { useEffect, useState } from "react";

import { getMySchedule } from "../../service/workShift";
import {
    connectWorkShiftRealtime,
    disconnectWorkShiftRealtime
} from "../../service/websocketService";
import { useNavigate, useLocation } from "react-router-dom";


export default function WeeklySchedule() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [scheduleData, setScheduleData] = useState({});
    const [loading, setLoading] = useState(false);
    const handleWorkShiftEvent = ({ event, data }) => {
        if (!data?.workDate || !scheduleData[data.workDate]) return;

        setScheduleData((prev) => {
            if (!prev[data.workDate]) return prev;

            const next = JSON.parse(JSON.stringify(prev));

            const session = mapShiftTypeToSession(data.shiftType);

            switch (event) {
                case "SHIFT_ASSIGNED":
                case "SHIFT_ASSIGNED_WEEK":
                case "SHIFT_ASSIGNED_BULK":
                    next[data.workDate][session].push(data);
                    break;

                case "SHIFT_UPDATED":
                    Object.keys(next[data.workDate]).forEach((s) => {
                        next[data.workDate][s] =
                            next[data.workDate][s].filter(
                                (x) => x.workShiftId !== data.workShiftId
                            );
                    });
                    next[data.workDate][session].push(data);
                    break;

                case "SHIFT_CANCELLED":
                    Object.keys(next[data.workDate]).forEach((s) => {
                        next[data.workDate][s] =
                            next[data.workDate][s].filter(
                                (x) => x.workShiftId !== data.workShiftId
                            );
                    });
                    break;
            }

            return next;
        });

    };

    useEffect(() => {
        loadWeekSchedule();
    }, [currentDate]);

    const getWeekDates = (date) => {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1);
        const monday = new Date(d.setDate(diff));

        const dates = [];
        for (let i = 0; i < 7; i++) {
            const current = new Date(monday);
            current.setDate(monday.getDate() + i);
            dates.push(current);
        }
        return dates;
    };

    const formatDate = (date) => {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const mapShiftTypeToSession = (shiftType) => {
        const mapping = {
            'MORNING': 'Sáng',
            'AFTERNOON': 'Chiều',
            'EVENING': 'Tối'
        };
        return mapping[shiftType] || 'Sáng';
    };

    const loadWeekSchedule = async () => {
        setLoading(true);
        try {
            const weekDates = getWeekDates(currentDate);
            const from = formatDate(weekDates[0]);
            const to = formatDate(weekDates[6]);

            const response = await getMySchedule(from, to); // ✅ BẮT BUỘC
            const data = response.data;

            const grouped = {};
            weekDates.forEach(date => {
                const dateStr = formatDate(date);
                grouped[dateStr] = {
                    Sáng: [],
                    Chiều: [],
                    Tối: []
                };
            });

            data.forEach(item => {
                const session = mapShiftTypeToSession(item.shiftType);
                if (grouped[item.workDate]) {
                    grouped[item.workDate][session].push(item);
                }
            });

            setScheduleData(grouped);
        } catch (error) {
            console.error("Lỗi tải lịch:", error);
        } finally {
            setLoading(false);
        }
    };

    const gridBackground = {
        backgroundImage: `
    linear-gradient(to right, #eee 1px, transparent 1px),
    linear-gradient(to bottom, #eee 1px, transparent 1px)
  `,
        backgroundSize: "20px 20px",
    };



    const goToPreviousWeek = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() - 7);
        setCurrentDate(newDate);
    };

    const goToNextWeek = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() + 7);
        setCurrentDate(newDate);
    };

    const goToToday = () => {
        setCurrentDate(new Date());
    };

    const weekDates = getWeekDates(currentDate);

    const getDayName = (date) => {
        const days = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
        return days[date.getDay()];
    };

    const formatDisplayDate = (date) => {
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    const isToday = (date) => {
        const today = new Date();
        return formatDate(date) === formatDate(today);
    };
    useEffect(() => {
        loadWeekSchedule();
    }, [currentDate]);

    useEffect(() => {
        if (Object.keys(scheduleData).length === 0) return;

        connectWorkShiftRealtime(handleWorkShiftEvent);
        return () => disconnectWorkShiftRealtime();
    }, [scheduleData]);
    const navigate = useNavigate();
    const location = useLocation();

    const goBackToProfile = () => {
        const position = localStorage.getItem("position"); // KITCHEN | COUNTER

        if (!position) {
            navigate("/staff/profile"); // fallback an toàn
            return;
        }

        navigate(`/${position.toLowerCase()}/profile`);
    };


    return (
        <div style={{ padding: '16px', backgroundColor: '#f8f9fa', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
            {/* Header */}
            <div style={{
                backgroundColor: 'white',
                padding: '14px 20px',
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderRadius: '4px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.08)'
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <button
                        onClick={goBackToProfile}
                        style={{
                            padding: "6px 14px",
                            backgroundColor: "#6c757d",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "13px",
                            fontWeight: 500
                        }}
                    >
                        ← Quay lại hồ sơ
                    </button>

                    <h2
                        style={{
                            margin: 0,
                            fontSize: "18px",
                            color: "#333",
                            fontWeight: 600
                        }}
                    >
                        Lịch làm theo tuần
                    </h2>
                </div>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input
                        type="date"
                        value={formatDate(currentDate)}
                        onChange={(e) => setCurrentDate(new Date(e.target.value))}
                        style={{
                            padding: '6px 10px',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '13px'
                        }}
                    />
                    <button
                        onClick={goToToday}
                        style={{
                            padding: '6px 14px',
                            backgroundColor: '#2196F3',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: 500
                        }}
                    >
                        📅 Hiện tại
                    </button>
                    <button
                        onClick={goToPreviousWeek}
                        style={{
                            padding: '6px 14px',
                            backgroundColor: '#4CAF50',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: 500
                        }}
                    >
                        ◄ Trở về
                    </button>
                    <button
                        onClick={goToNextWeek}
                        style={{
                            padding: '6px 14px',
                            backgroundColor: '#4CAF50',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: 500
                        }}
                    >
                        Tiếp ►
                    </button>
                </div>
            </div>

            {loading ? (
                <div style={{
                    textAlign: 'center',
                    padding: '60px',
                    backgroundColor: 'white',
                    borderRadius: '4px'
                }}>
                    <div style={{ fontSize: '16px', color: '#666' }}>Đang tải dữ liệu...</div>
                </div>
            ) : (
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '4px',
                    overflow: 'auto',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.08)'
                }}>
                    <table style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        minWidth: '900px'
                    }}>
                        <thead>
                            <tr>
                                <th style={{
                                    padding: '12px',
                                    textAlign: 'center',
                                    backgroundColor: '#2196F3',
                                    color: 'white',
                                    borderRight: '1px solid rgba(255,255,255,0.2)',
                                    width: '100px',
                                    fontSize: '14px',
                                    fontWeight: 600
                                }}>
                                    Ca làm
                                </th>
                                {weekDates.map((date, idx) => {
                                    const today = isToday(date);
                                    return (
                                        <th
                                            key={idx}
                                            style={{
                                                padding: '10px 8px',
                                                textAlign: 'center',
                                                backgroundColor: today ? '#1976D2' : '#2196F3',
                                                color: 'white',
                                                borderRight: idx < 6 ? '1px solid rgba(255,255,255,0.2)' : 'none',
                                                minWidth: '140px',
                                                fontSize: '13px'
                                            }}
                                        >
                                            <div style={{ fontWeight: 600, marginBottom: '4px' }}>
                                                {getDayName(date)}
                                            </div>
                                            <div style={{ fontSize: '12px', opacity: 0.95 }}>
                                                {formatDisplayDate(date)}
                                            </div>
                                        </th>
                                    );
                                })}
                            </tr>
                        </thead>
                        <tbody>
                            {['Sáng', 'Chiều', 'Tối'].map((session, sessionIdx) => (
                                <tr key={session}>
                                    <td style={{
                                        padding: '12px',
                                        textAlign: 'center',
                                        fontWeight: 600,
                                        backgroundColor: '#FFFDE7',
                                        borderRight: '1px solid #e0e0e0',
                                        borderBottom: sessionIdx < 2 ? '1px solid #e0e0e0' : 'none',
                                        color: '#333',
                                        fontSize: '14px'
                                    }}>
                                        {session}
                                    </td>
                                    {weekDates.map((date, dateIdx) => {
                                        const dateStr = formatDate(date);
                                        const shifts = scheduleData[dateStr]?.[session] || [];
                                        const hasShift = shifts.length > 0;

                                        return (
                                            <td
                                                key={dateIdx}
                                                style={{
                                                    padding: "6px",
                                                    position: "relative",
                                                    borderRight: dateIdx < 6 ? "1px solid #e0e0e0" : "none",
                                                    borderBottom: sessionIdx < 2 ? "1px solid #e0e0e0" : "none",

                                                    ...gridBackground,
                                                    backgroundColor: "#fff",

                                                    // ✅ CAO / THẤP GIỐNG SITE TRƯỜNG
                                                    height: hasShift ? "220px" : "90px",
                                                    minHeight: hasShift ? "220px" : "90px",

                                                    verticalAlign: "top",
                                                }}
                                            >

                                                {shifts.map((shift) => (
                                                    <div
                                                        key={shift.workShiftId}
                                                        style={{
                                                            position: "absolute",
                                                            top: "16px",
                                                            left: "16px",
                                                            right: "16px",

                                                            height: "170px",
                                                            padding: "12px",

                                                            backgroundColor: "#8BC34A",
                                                            borderRadius: "6px",
                                                            boxShadow: "0 2px 4px rgba(0,0,0,0.15)",

                                                            overflow: "hidden",
                                                            fontSize: "13px",
                                                            color: "#1B5E20",
                                                            lineHeight: "1.4",
                                                        }}
                                                    >
                                                        <div style={{ fontWeight: 600 }}>
                                                            Tên: {shift.staffName}
                                                        </div>

                                                        {shift.floors?.length > 0 && (
                                                            <div>Tầng: {shift.floors.join(", ")}</div>
                                                        )}

                                                        {shift.note && (
                                                            <div
                                                                title={shift.note}
                                                                style={{
                                                                    fontStyle: "italic",
                                                                    whiteSpace: "nowrap",
                                                                    overflow: "hidden",
                                                                    textOverflow: "ellipsis",
                                                                }}
                                                            >
                                                                Ghi chú: {shift.note}
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}