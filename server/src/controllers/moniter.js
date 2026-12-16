import axios from 'axios'

const createMoniter = async (req ,res) => {
    try {
        const {name , url , method} = req.body

        const apiMethod = method.toUpperCase();

        if(!name || !url || !apiMethod){
            return res.status(400).json({
                success: false,
                message: 'Name, URL and method are required'
            });
        }

        const startTime = Date.now();

        let response ;
        let isSuccess = false;
        let errorMessage = "";

        try {
            response = await axios({
                method : apiMethod,
                url : url
            })

            isSuccess = response.ok;
        } catch (error) {
            errorMessage=error;
        }

        const endTime = Date.now()

        const responseTime = endTime - startTime

        res.status(201).json({
            success : true,
            message : "API registerd Successfully",
            data : {
                name,
                url,
                method: method.toUpperCase(),
                statusCode: response?.status || null,
                isSuccess,
                responseTime: `${responseTime/1000} sec`,
                checkedAt: new Date().toISOString(),
                error: errorMessage,
                response: response.data
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

export { createMoniter }