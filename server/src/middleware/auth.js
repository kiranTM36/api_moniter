import jwt from 'jsonwebtoken';
import postgresConnection from '../shared/postgresdb.js';
import config from '../shared/index.js';

const authorize = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const bearerToken = authHeader?.startsWith("Bearer ")
            ? authHeader.slice(7).trim()
            : undefined;
        const token = req.cookies?.API_Monitor || bearerToken;

        console.log("Cookies received:", req.cookies);
        console.log("Token received:", token ? (req.cookies?.API_Monitor ? "COOKIE" : "BEARER") : "NO");

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token not available"
            });
        }

        const decoded = jwt.verify(token, config.jwt.secret);

        const sql = "SELECT * FROM users WHERE email = $1";

        const result = await postgresConnection.getPool().query(sql, [
            decoded.email
        ]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        req.user = result.rows[0];

        next();

    } catch (error) {
        console.error("Authorization Error:", error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};


const authenticate = (role) => {
    return (req, res, next) => {
        try {
            const user = req.user;

            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "User not authenticated"
                });
            }

            if (user.role !== role) {
                return res.status(403).json({
                    success: false,
                    message: "Access denied"
                });
            }

            next();

        } catch (error) {
            console.error("Authentication Error:", error);

            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    };
};

export { authorize, authenticate };
