import axios from 'axios';
import postgresConnection from '../shared/postgresdb.js';

const createMoniter = async (req, res) => {
    try {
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
        
        const sql2 = `
    INSERT INTO monitoring_results
    (api_id, status_code, response_time , is_success, error_message)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
`;

        const result2 = await postgresConnection
    .getPool()
    .query(sql2, [
        result.rows[0].id,
        response?.status || null,
        responseTime,
        isSuccess,
        errorMessage
    ]);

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

const getMoniteredAPI = async(req , res) => {
    try {
        const sql = "SELECT * FROM monitored_apis m INNER JOIN monitoring_results r ON m.id = r.api_id WHERE m.user_id = $1;";

        const response = await postgresConnection.getPool().query(sql , [req.user.id])

        if(response.rows.length === 0){
            return res.status(404).json({
                message : "Monitored API NOT FOUND",
                success : false,
                data : null
            })
        }

        res.status(200).json({
            message : "Monitored API",
            success : true,
            data : response.rows
        })
    } catch (error) {
        
    }
}

const getAPIByName = async(req , res) =>{
    try {
        const {name} = req.params
        const sql  = "SELECT * FROM monitored_apis WHERE name = $1"

        const result = await postgresConnection.getPool().query(sql , [name])

        res.status(200).json({
            message : "LOg",
            data : result.rows
        })
        
    } catch (error) {
        console.log(error);
    }
}

export { createMoniter , getMoniteredAPI , getAPIByName };
