import z, {
    success
} from 'zod';
import bcrypt from 'bcrypt';
import postgresConnection from '../shared/postgresdb.js';
import jwt from 'jsonwebtoken'
import config from '../shared/index.js';

// Validate registration data
const registerSchema = z.object({
    email: z.email(),
    username: z.string().min(5, "Username must be at least 5 characters"),
    password: z.string().min(5, "Username must be at least 5 characters"),
});

// Register user
const registerUser = async (req, res) => {
    try {

        const result = registerSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid data",
                errors: result.error.issues
            });
        }

        const {
            username,
            email,
            password
        } = result.data;

        const salt = await bcrypt.genSalt(10);

        const hashPassword = await bcrypt.hash(password, salt);

        // SQL query
        const sql = `
            INSERT INTO users (name, email, password)
            VALUES ($1, $2, $3)
            RETURNING id, name, email, role, created_at
        `;

        const user = await postgresConnection.getPool().query(sql, [
            username,
            email,
            hashPassword
        ]);

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user.rows[0]
        });

    } catch (error) {

        // Duplicate email
        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        console.error("Registration Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1, "Password is required")
});

//Login User
const login = async (req, res) => {
    try {

        // Validate login data
        const result = loginSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid data",
                errors: result.error.issues
            });
        }

        const {
            email,
            password
        } = result.data;

        // Find user by email
        const sql = "SELECT * FROM users WHERE email = $1";

        const resultUser = await postgresConnection.getPool().query(sql, [email]);

        // Check if user exists
        if (resultUser.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const user = resultUser.rows[0];

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT
        const token = jwt.sign({
                id: user.id,
                email: user.email,
                role: user.role
            },
            config.jwt.secret, {
                expiresIn: config.jwt.expiresIn
            }
        );

        res.cookie("API_Monitor", token, {
            maxAge: 1000 * 60 * 60 * 24 * 30,
            httpOnly: true,
            secure: config.cookie.secure,
            sameSite: config.cookie.sameSite
        });

        return res.status(200).json({
            success: true,
            message: "User login successfully",
            token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const googleLogin = async (req, res) => {
    try {
        const { email, sub, name, email_verified } = req.body;

        if (!email_verified) {
            return res.status(400).json({
                message: "Google Email not Verified",
                success: false
            });
        }

        const sql1 = "SELECT * FROM users WHERE email = $1";

        let result = await postgresConnection.getPool().query(sql1, [email]);

        // If user does not exist, create one
        if (result.rowCount === 0) {
            const sql = `
                INSERT INTO users (name, email, google_id)
                VALUES ($1, $2, $3)
                RETURNING *
            `;

            result = await postgresConnection.getPool().query(
                sql,
                [name, email, sub]
            );
        }

        const user = result.rows[0];

        const token = jwt.sign(
            {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            config.jwt.secret,
            {
                expiresIn: config.jwt.expiresIn
            }
        );

        res.cookie("API_Monitor", token, {
            maxAge: 1000 * 60 * 60 * 24 * 30,
            httpOnly: true,
            secure: config.cookie.secure,
            sameSite: config.cookie.sameSite
        });

        return res.status(200).json({
            success: true,
            message: "User login successfully",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const logOut = (req, res) => {
    res.clearCookie('API_Monitor', {
        httpOnly: true,
        secure: config.cookie.secure,
        sameSite: config.cookie.sameSite,
        path: '/'
    });

    return res.status(200).json({
        success: true,
        message: 'Logged out successfully'
    });
};

export {
    registerUser,
    login,
    googleLogin,
    logOut
};