/**
 * @function errorHandling
 * @description Centralized Express error handler middleware.
 * This function is the final stop for any errors (thrown or passed via next(err))
 * encountered during request processing. It formats the error response for the client.
 * @param {Error} err - The error object passed by Express (must be the first argument).
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function (required signature, but typically unused here).
 */
const errorHandling = (err:any, req:any, res:any, next:any) => {
    // Log the full error stack trace to the console for server-side debugging.
    console.log(err.stack);

    // Determine the appropriate HTTP status code. 
    // It prioritizes specific error properties (err.status or err.statusCode) 
    // and defaults to 500 (Internal Server Error) if none is found.
    const statusCode = err.status || err.statusCode || 500;

    // Send the structured JSON error response back to the client.
    res.status(statusCode).json({
        status: statusCode,
        // Send a user-friendly message, preferring the error object's message
        // and defaulting to a generic "Internal Server Error" if no message is present.
        messeage: err.message || "Internal Server Error",
    })
}

// Export the middleware so it can be used by the Express application instance.
export default errorHandling;