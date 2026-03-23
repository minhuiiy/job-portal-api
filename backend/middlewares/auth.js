const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Bảo vệ các route (Protect routes)
exports.protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        // Lấy token từ header Bearer
        token = req.headers.authorization.split(' ')[1];
    }

    // Kiểm tra token tồn tại
    if (!token) {
        return res.status(401).json({ success: false, error: 'Không có quyền truy cập vào route này' });
    }

    try {
        // Xác thực token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(decoded.id);

        next();
    } catch (err) {
        return res.status(401).json({ success: false, error: 'Token không hợp lệ hoặc đã hết hạn' });
    }
};

// Phân quyền theo Role (Grant access to specific roles)
exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                error: `User role ${req.user.role} không được phép truy cập route này`,
            });
        }
        next();
    };
};
