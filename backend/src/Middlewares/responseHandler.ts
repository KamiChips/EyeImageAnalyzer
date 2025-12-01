/**
 * @function handleResponse
 * @description Utility function for sending standardized HTTP responses.
 * This function enforces a consistent JSON structure across the API,
 * including the HTTP status code, a message, and optional data payload.
 * It simplifies controller logic by centralizing the response formatting.
 * @param {object} res - Express response object.
 * @param {number} status - The HTTP status code (e.g., 200, 201, 400).
 * @param {string} message - A human-readable message describing the outcome.
 * @param {any} [data=null] - Optional payload containing the requested/created resource or related information.
 */
const handleResponse = (res: any, status: any, message: string, data: any = null) => {
    // Set the HTTP status code of the response.
    res.status(status).json({
        // Include the numeric status code in the body for clarity on the client side.
        status,
        // The descriptive outcome message.
        message,
        // The primary payload, defaulting to null if no data is provided.
        data,
    });
};

// Export the response handler for use in Express controllers and middlewares.
export default handleResponse;