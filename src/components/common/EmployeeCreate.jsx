import { useState } from "react";
import { Eye, EyeOff, Users, Phone, Mail, Lock, MapPin, Home, Navigation, Building, FileText, UserPlus, CheckCircle } from "lucide-react";
import ToastMessage from "../../service/ToastMessage";
import { createEmployee } from "../../service/userService";

const EmployeeCreate = () => {
    const [loading, setLoading] = useState(false);

    const [toast, setToast] = useState({
        show: false,
        message: "",
        variant: "danger",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [hoverEye, setHoverEye] = useState(false);
    const [avatar, setAvatar] = useState(null);

    const getPasswordStrength = (password) => {
        if (!password) return { level: "EMPTY", label: "", color: "#dee2e6" };

        if (password.length < 6) {
            return { level: "WEAK", label: "Mật khẩu yếu", color: "#e74c3c" };
        }

        const mediumRegex = /^(?=.*[a-zA-Z])(?=.*\d).{6,}$/;
        if (!mediumRegex.test(password)) {
            return { level: "WEAK", label: "Mật khẩu yếu", color: "#e74c3c" };
        }

        const strongRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

        if (strongRegex.test(password)) {
            return { level: "STRONG", label: "Mật khẩu mạnh", color: "#2ecc71" };
        }

        return { level: "MEDIUM", label: "Mật khẩu trung bình", color: "#f1c40f" };
    };



    const extractErrorMessage = (error) => {
        if (!error.response) return "Không thể kết nối server";

        const data = error.response.data;

        // Trường hợp backend trả message đơn
        if (data.message) return data.message;

        // Trường hợp validation nhiều field
        if (data.errors) {
            return Object.values(data.errors).join(", ");
        }

        return "Có lỗi xảy ra";
    };

    const [form, setForm] = useState({
        userName: "",
        phone: "",
        email: "",
        password: "",
        roleNames: ["STAFF"],
        position: "SERVICE",
        address: {
            ward: "",
            stress: "",
            city: "",
            district: "",
            country: "Việt Nam",
            note: "",
        },
    });
    const passwordStrength = getPasswordStrength(form.password);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddressChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            address: {
                ...prev.address,
                [name]: value,
            },
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        // JSON user
        formData.append(
            "user",
            new Blob([JSON.stringify(form)], { type: "application/json" })
        );

        // file avatar
        if (avatar) {
            formData.append("files", avatar);

        }

        try {
            setLoading(true);
            await createEmployee(formData);

            setToast({
                show: true,
                message: "Tạo nhân viên thành công",
                variant: "success",
            });

            handleReset();
        } catch (error) {
            setToast({
                show: true,
                message: extractErrorMessage(error),
                variant: "danger",
            });
        } finally {
            setLoading(false);
        }
    };


    const handleReset = () => {
        setForm({
            userName: "",
            phone: "",
            email: "",
            password: "",
            roleNames: ["STAFF"],
            position: "SERVICE",
            address: {
                ward: "",
                stress: "",
                city: "",
                district: "",
                country: "Việt Nam",
                note: "",
            },
        });
    };

    return (
        <div style={{
            background: 'white',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }}>
            {/* Success Message */}


            {/* Form Container */}
            <div style={{
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                padding: '32px',
                border: '1px solid #e9ecef'
            }}>
                {/* Thông tin cá nhân */}
                <div style={{
                    marginBottom: '32px',
                    paddingBottom: '28px',
                    borderBottom: '2px solid #e9ecef'
                }}>
                    <h5 style={{
                        color: '#3498db',
                        fontWeight: '600',
                        marginBottom: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '17px'
                    }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Users size={18} color="white" strokeWidth={2.5} />
                        </div>
                        Thông tin cá nhân
                    </h5>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                        <div>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <Users size={16} style={{ marginRight: '6px', color: '#3498db' }} />
                                Họ tên <span style={{ color: '#e74c3c', marginLeft: '4px' }}>*</span>
                            </label>
                            <input
                                name="userName"
                                value={form.userName}
                                onChange={handleChange}
                                required
                                placeholder="Nhập họ tên"
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#3498db';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(52, 152, 219, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        <div>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <Phone size={16} style={{ marginRight: '6px', color: '#3498db' }} />
                                Số điện thoại <span style={{ color: '#e74c3c', marginLeft: '4px' }}>*</span>
                            </label>
                            <input
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                required
                                placeholder="Nhập số điện thoại"
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#3498db';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(52, 152, 219, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        <div>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <Mail size={16} style={{ marginRight: '6px', color: '#3498db' }} />
                                Email <span style={{ color: '#e74c3c', marginLeft: '4px' }}>*</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                placeholder="example@email.com"
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#3498db';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(52, 152, 219, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        <div style={{ position: "relative" }}>
                            <label
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    color: "#495057",
                                    fontWeight: "500",
                                    marginBottom: "8px",
                                    fontSize: "14px",
                                }}
                            >
                                <Lock size={16} style={{ marginRight: "6px", color: "#3498db" }} />
                                Mật khẩu <span style={{ color: "#e74c3c", marginLeft: "4px" }}>*</span>
                            </label>

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                placeholder="Nhập mật khẩu"
                                style={{
                                    width: "100%",
                                    border: `2px solid ${passwordStrength.color}`,
                                    borderRadius: "8px",
                                    padding: "11px 44px 11px 14px",
                                    fontSize: "14px",
                                    outline: "none",
                                    backgroundColor: "#f8f9fa",
                                }}
                            />

                            {/* ICON HIỆN / ẨN */}
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: "absolute",
                                    right: "10px",
                                    top: "36px",
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    color: "#6c757d",
                                }}
                                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>

                            {/* ĐÁNH GIÁ ĐỘ MẠNH */}
                            {passwordStrength.label && (
                                <div
                                    style={{
                                        marginTop: "6px",
                                        fontSize: "12px",
                                        fontWeight: "500",
                                        color: passwordStrength.color,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "6px",
                                    }}
                                >
                                    <CheckCircle size={14} />
                                    {passwordStrength.label}
                                </div>
                            )}
                        </div>

                        <div>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <Building size={16} style={{ marginRight: '6px', color: '#3498db' }} />
                                Chức vụ <span style={{ color: '#e74c3c', marginLeft: '4px' }}>*</span>
                            </label>
                            <select
                                name="position"
                                value={form.position}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa',
                                    cursor: 'pointer'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#3498db';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(52, 152, 219, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            >
                                <option value="COUNTER">Nhân viên phục vụ</option>
                                <option value="SERVICE">Phục vụ</option>
                                <option value="KITCHEN">Đầu bếp</option>

                            </select>
                        </div>
                        <div>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <Users size={16} style={{ marginRight: '6px', color: '#3498db' }} />
                                Ngày sinh <span style={{ color: '#e74c3c', marginLeft: '4px' }}>*</span>
                            </label>

                            <input
                                type="date"
                                name="brithDay"
                                value={form.brithDay}
                                onChange={handleChange}
                                required
                                placeholder="Chọn ngày sinh"
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#3498db';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(52, 152, 219, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                    </div>
                </div>

                {/* Địa chỉ */}
                <div style={{ marginBottom: '32px' }}>
                    <h5 style={{
                        color: '#2ecc71',
                        fontWeight: '600',
                        marginBottom: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '17px'
                    }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            background: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <MapPin size={18} color="white" strokeWidth={2.5} />
                        </div>
                        Địa chỉ
                    </h5>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                        <div>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <Home size={16} style={{ marginRight: '6px', color: '#2ecc71' }} />
                                Phường
                            </label>
                            <input
                                name="ward"
                                value={form.address.ward}
                                onChange={handleAddressChange}
                                placeholder="Nhập phường"
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2ecc71';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        <div>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <Navigation size={16} style={{ marginRight: '6px', color: '#2ecc71' }} />
                                Đường
                            </label>
                            <input
                                name="stress"
                                value={form.address.stress}
                                onChange={handleAddressChange}
                                placeholder="Nhập đường"
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2ecc71';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        <div>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <MapPin size={16} style={{ marginRight: '6px', color: '#2ecc71' }} />
                                Quận
                            </label>
                            <input
                                name="district"
                                value={form.address.district}
                                onChange={handleAddressChange}
                                placeholder="Nhập quận"
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2ecc71';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        <div>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <Building size={16} style={{ marginRight: '6px', color: '#2ecc71' }} />
                                Thành phố
                            </label>
                            <input
                                name="city"
                                value={form.address.city}
                                onChange={handleAddressChange}
                                placeholder="Nhập thành phố"
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2ecc71';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        <div style={{ gridColumn: "1 / -1" }}>
    <label
        style={{
            display: "block",
            fontWeight: 500,
            marginBottom: "8px",
            color: "#495057",
            fontSize: "14px",
        }}
    >
        Ảnh đại diện
    </label>

    <div
        style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
        }}
    >
        {/* Preview */}
        <div
            style={{
                width: "120px",          // 🔹 to hơn
                height: "120px",
                borderRadius: "10px",
                border: "1px solid #dee2e6",
                backgroundColor: "#f8f9fa",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                flexShrink: 0,
            }}
        >
            {avatar ? (
                <img
                    src={URL.createObjectURL(avatar)}
                    alt="Avatar preview"
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                    }}
                />
            ) : (
                <span style={{ fontSize: "12px", color: "#adb5bd" }}>
                    Chưa có ảnh
                </span>
            )}
        </div>

        {/* Actions */}
        <div>
            <input
                type="file"
                accept="image/*"
                id="avatarUpload"
                style={{ display: "none" }}
                onChange={(e) => setAvatar(e.target.files[0])}
            />

            <div style={{ display: "flex", gap: "8px" }}>
                <label
                    htmlFor="avatarUpload"
                    style={{
                        padding: "10px 18px",
                        border: "1px solid #ced4da",
                        borderRadius: "6px",
                        backgroundColor: "#ffffff",
                        cursor: "pointer",
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "#495057",
                    }}
                >
                    Chọn ảnh
                </label>

                {avatar && (
                    <button
                        type="button"
                        onClick={() => setAvatar(null)}
                        style={{
                            padding: "10px 18px",
                            border: "1px solid #dc3545",
                            borderRadius: "6px",
                            backgroundColor: "#ffffff",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: 500,
                            color: "#dc3545",
                        }}
                    >
                        Bỏ ảnh
                    </button>
                )}
            </div>

            {/* 🔒 TÊN ẢNH – chỉ hiện khi đã chọn */}
            {avatar && (
                <div
                    style={{
                        marginTop: "6px",
                        fontSize: "12px",
                        color: "#6c757d",
                        maxWidth: "260px",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis", // 🔹 gọn gàng
                    }}
                    title={avatar.name}
                >
                    {avatar.name}
                </div>
            )}
        </div>
    </div>
</div>




                        <div style={{ gridColumn: '1 / -1' }}>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                color: '#495057',
                                fontWeight: '500',
                                marginBottom: '8px',
                                fontSize: '14px'
                            }}>
                                <FileText size={16} style={{ marginRight: '6px', color: '#2ecc71' }} />
                                Ghi chú
                            </label>
                            <textarea
                                rows={3}
                                name="note"
                                value={form.address.note}
                                onChange={handleAddressChange}
                                placeholder="Thêm ghi chú (nếu có)"
                                style={{
                                    width: '100%',
                                    border: '2px solid #dee2e6',
                                    borderRadius: '8px',
                                    padding: '11px 14px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    backgroundColor: '#f8f9fa',
                                    resize: 'vertical',
                                    fontFamily: 'inherit'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2ecc71';
                                    e.target.style.backgroundColor = 'white';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#dee2e6';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Submit Buttons */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '28px', paddingTop: '20px', borderTop: '2px solid #e9ecef' }}>
                    <button
                        type="button"
                        onClick={handleReset}
                        style={{
                            background: 'white',
                            border: '2px solid #adb5bd',
                            borderRadius: '8px',
                            padding: '11px 24px',
                            fontWeight: '600',
                            fontSize: '14px',
                            color: '#6c757d',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#f8f9fa';
                            e.target.style.borderColor = '#6c757d';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'white';
                            e.target.style.borderColor = '#adb5bd';
                        }}
                    >
                        Hủy bỏ
                    </button>
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={loading}
                        style={{
                            background: loading ? '#adb5bd' : 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '11px 28px',
                            fontWeight: '600',
                            fontSize: '14px',
                            color: 'white',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            boxShadow: loading ? 'none' : '0 2px 8px rgba(46, 204, 113, 0.3)',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                        onMouseEnter={(e) => {
                            if (!loading) {
                                e.target.style.transform = 'translateY(-1px)';
                                e.target.style.boxShadow = '0 4px 12px rgba(46, 204, 113, 0.4)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!loading) {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 2px 8px rgba(46, 204, 113, 0.3)';
                            }
                        }}
                    >
                        {loading ? (
                            <>
                                <div style={{
                                    width: '16px',
                                    height: '16px',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    borderTop: '2px solid white',
                                    borderRadius: '50%',
                                    animation: 'spin 0.8s linear infinite'
                                }} />
                                Đang xử lý...
                            </>
                        ) : (
                            <>
                                <UserPlus size={16} strokeWidth={2.5} />
                                Tạo nhân viên
                            </>
                        )}
                    </button>
                </div>
            </div>

            <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
          @keyframes lookAround {
    0%, 100% {
        transform: translateX(0) rotate(0deg);
    }
    25% {
        transform: translateX(-3px) rotate(-8deg);
    }
    50% {
        transform: translateX(3px) rotate(8deg);
    }
    75% {
        transform: translateX(-3px) rotate(-8deg);
    }
}

@keyframes pandaLook {
    0%, 100% {
        transform: rotate(0deg);
    }
    25% {
        transform: rotate(-8deg);
    }
    50% {
        transform: rotate(0deg);
    }
    75% {
        transform: rotate(8deg);
    }
}

@keyframes eyeballMove {
    0%, 100% {
        transform: translateX(0);
    }
    25% {
        transform: translateX(-3px);
    }
    50% {
        transform: translateX(0);
    }
    75% {
        transform: translateX(3px);
    }
}


      `}</style>
            <ToastMessage
                show={toast.show}
                message={toast.message}
                variant={toast.variant}
                onClose={() => setToast({ ...toast, show: false })}
            />

        </div>
    );
};

export default EmployeeCreate;