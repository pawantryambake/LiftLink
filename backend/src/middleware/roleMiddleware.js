/**
 * @file roleMiddleware.js
 * @description Role-based access control middleware.
 * Restricts route access to users with specific roles.
 * Must be used AFTER the protect (authMiddleware) middleware.
 */

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated.',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Requires role: ${roles.join(' or ')}. Your role: ${req.user.role}`,
      });
    }

    next();
  };
};

module.exports = { requireRole };
