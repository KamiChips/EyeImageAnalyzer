// Import service functions for CRUD operations on the PatientKey model.
import { 
    createPatientKeyService, 
    updatePatientKeyService, 
    deletePatientKeyService, 
    getAllPatientsKeysService, 
    getPatientKeyByIdService,
    getPatientKeyBySecureKeyService
} from "../Models/PatientKey.js";

// Import the utility function for standardized HTTP response handling.
import handleResponse from "../Middlewares/responseHandler.js";

/**
 * @async
 * @function createPatientKey
 * @description Controller to handle the creation of a new patient security key record.
 * This key acts as a unique identifier or link for patient data security/access.
 * @param {object} req - Express request object (contains body data).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const createPatientKey = async (req:any, res:any, next:any) => {
    // Extract the secure key value from the request body.
    const secure_key = req.body.secure_key;

    // Input validation: Ensure the secure key is provided.
    if (!secure_key){
        // Return a 400 Bad Request if the required field is missing.
        return handleResponse(res, 400, "Missing requires fields", secure_key);
    }

    try{
        // Call the service to persist the new key in the database.
        const newKey = await createPatientKeyService(secure_key);
        
        // Respond with a 201 Created status upon successful key creation.
        handleResponse(res, 201, "Patient key created successfully", newKey);

    }catch(err){
        // Pass any service/database errors to the Express error handler.
        next(err);
    }
};

/**
 * @async
 * @function getAllPatientsKeys
 * @description Controller to retrieve all patient security key records.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getAllPatientsKeys = async (req:any, res:any, next:any) => {
    try{
        // Call the service to fetch all keys.
        const keys = await getAllPatientsKeysService();
        
        // Respond with a 200 OK status and the list of keys.
        handleResponse(res, 200, "Keys retrived succesfully", keys);
    }catch(err){
        next(err);
    }
};

/**
 * @async
 * @function getPatientKeyById
 * @description Controller to retrieve a single patient key record by its primary key ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getPatientKeyById = async (req:any, res:any, next:any) => {
    try{
        // Fetch the specific key using the ID from request parameters.
        const key = await getPatientKeyByIdService(req.params.id);
        
        // Check if the key was found. If not, return a 404 Not Found response.
        if (!key) return handleResponse(res, 404, "Key not Found");
        
        // Respond with a 200 OK status and the key data.
        handleResponse(res, 200, "Key retreived successfully", key);
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function updatePatientKey
 * @description Controller to handle the update of an existing patient key's secure value.
 * @param {object} req - Express request object (contains ID in params and update data in body).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const updatePatientKey = async (req:any, res:any, next:any) => {
    // Extract the new secure key value.
    const secure_key = req.body.secure_key;

    // Input validation: Ensure the new key value is provided.
    if (!secure_key){
        return handleResponse(res, 400, "Missing requires fields", secure_key);
    }

    try{
        // Call the service to update the key using its primary ID.
        const updatedKey = await updatePatientKeyService(req.params.id, secure_key);
        
        // Check if the update affected a record (i.e., if the key ID was found).
        if (!updatedKey) return handleResponse(res, 404, "Key not Found");
        
        // Respond with a 200 OK status and the updated key data.
        handleResponse(res, 200, "Key updated successfully", updatedKey);
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function deletePatientKey
 * @description Controller to handle the deletion of a patient key record by its ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const deletePatientKey = async (req:any, res:any, next:any) => {
    try{
        // Call the service to delete the key record.
        const deletedKey = deletePatientKeyService(req.params.id);
        
        // Check if a key was actually deleted (if the ID existed).
        if (!deletedKey) return handleResponse(res, 404, "Key not found");
        
        // Respond with a 200 OK status upon successful deletion.
        handleResponse(res, 200, "Key deleted successfully", deletedKey);

    }catch(err){
        next(err);
    }
};

export const getPatientKeyBySecureKey = async (req:any, res:any, next:any) => {
    const secure_key = req.body.key;

    if (!secure_key){
        return handleResponse(res,400, "Missing required fields");
    }

    try {
        
        const key = await getPatientKeyBySecureKeyService(secure_key);
        if (!key) return handleResponse(res, 404, "Key not found");

        handleResponse(res,200,"Key retrieved succesfully", key);

        } catch (error) {
        next(error);
    }
}