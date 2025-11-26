// standardized response function
const handleResponse = (res: any, status: any, message: string, data: any = null) => {
    res.status(status).json({
        status,
        message,
        data,
    });
};

export default handleResponse;