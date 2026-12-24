export function attachDemoUser(req, _res, next) {
  // Hỗ trợ test nhanh qua header: x-user-id, x-user-role (student | librarian | admin)
  req.user = {
    id: req.header("x-user-id") || "22510423",
    role: req.header("x-user-role") || "student",
    campusId: req.header("x-campus-id") || "CS1",
  };
  next();
}

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: "FORBIDDEN",
        message: "Bạn không có quyền thực hiện thao tác này.",
      });
    }
    next();
  };
}
