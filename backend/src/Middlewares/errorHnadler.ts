// centralized error handling
const errorHandling = (err:any, res:any, req:any, next:any) => {
    console.log(err.stack);
    res.status(500).json({
        status: 500,
        messeage: "Internal Server Error",
        error: err.message,
    })
}

export default errorHandling;