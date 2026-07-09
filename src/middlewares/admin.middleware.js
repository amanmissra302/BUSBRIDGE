async function adminMiddleware(req, res, next) {
    if (req.user.role !== "ADMIN") {
        return res.status(403).json({
            message: "Access Denied. Admin access required."
        });
    }

    next();
}

module.exports = adminMiddleware;