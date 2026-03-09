exports.authMock = (req, res, next) => {
  const role = req.headers["x-user-role"];

  if (!role) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  req.user = { role };

  next();
};

exports.requireRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
};