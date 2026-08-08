/**
 * @file roleMiddleware.js
 * @description Role-based authorization middleware. Restricts route access to specified roles (admin, user, gym-owner, trainer).
 */

const roleMiddleware = (allowedRoles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthenticated' });
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: 'Access forbidden: Insufficient permissions' });
    }

    next();
  };
};

module.exports = roleMiddleware;
