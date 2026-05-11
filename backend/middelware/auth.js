const auth = (req, res, next) => {
  if (req.isAuthenticated()) {
    req.session.user = req.user; // Store user in session
    return next();
  }

  return res.status(401).json({
    message: "Please login first"
  });
};
const adminAuth = (req, res, next) => {
  if (req.isAuthenticated() && req.user.role === 'admin') {
    req.session.user = req.user; // Store user in session
    return next();
  }

  return res.status(403).json({
    message: "Access denied. Admins only."
  });
};

module.exports = { auth, adminAuth };
