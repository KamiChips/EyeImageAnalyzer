// centralized error handling
const errorHandling = (err:any, req:any, res:any, next:any) => {
    console.log(err.stack);

    const statusCode = err.status || err.statusCode || 500;

    res.status(statusCode).json({
        status: statusCode,
        messeage: err.message || "Internal Server Error",
        error: err.message,
    })
}

export default errorHandling;