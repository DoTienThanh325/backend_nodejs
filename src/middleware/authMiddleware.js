const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "unauthorized user" });
        }

        const token = authHeader.split(" ")[1];
        const match = jwt.verify(token, process.env.JWT_SECRET);

        if (!match) {
            return res.status(401).json({ message: "no role" });
        }

        next();
    } catch (err) {
        return res.status(500).json({ message: "server error" + err });
    }
}

module.exports = authMiddleware;