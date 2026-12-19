
import axios from 'axios';
import postgresConnection from '../shared/postgresdb.js';

const createMoniter = async (req, res) => {
    try {
        console.log('Authenticated user:', req.user);
        const { name, url, method } = req.body;

        if (!name || !url || !method) {
            return res.status(400).json({
                success: false,
                message: 'Name, URL and method are required'
            });
        }

        const apiMethod = method.toUpperCase();

        const allowedMethods = ['GET', 'POST', 'DELETE', 'PUT', 'PATCH'];

        if (!allowedMethods.includes(apiMethod)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid HTTP method'
            });
        }

        const startTime = Date.now();

        let response;
        let isSuccess = false;
        let errorMessage = null;

        try {
            response = await axios({
                method: apiMethod,
                url: url
            });

            isSuccess = response.status >= 200 && response.status < 300;

        } catch (error) {
            errorMessage = error.message;
            response = error.response;
        }

        const endTime = Date.now();
        const responseTime = endTime - startTime;

        const sql = `
            INSERT INTO monitored_apis
            (user_id, name, url, method)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `;

        const result = await postgresConnection
            .getPool()
            .query(sql, [req.user.id, name, url, apiMethod]);

        return res.status(201).json({
            success: true,
            message: 'API registered successfully',
            data: {
                ...result.rows[0],
                statusCode: response?.status || null,
                isSuccess,
                responseTime: `${responseTime / 1000} sec`,
                checkedAt: new Date().toISOString(),
                error: errorMessage,
                response: response?.data || null
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

export { createMoniter };
