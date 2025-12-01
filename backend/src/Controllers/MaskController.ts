// Import service functions for CRUD and specific query operations from the Mask model.
import { 
    createMaskService, 
    updateMaskService, 
    deleteMaskService, 
    getAllMasksByImageIdService, 
    getMaskByIdService
} from "../Models/Mask.js";

// Import the utility function for standardized HTTP response handling.
import handleResponse from "../Middlewares/responseHandler.js";

/**
 * @async
 * @function createMask
 * @description Controller to handle the creation of a new image mask record.
 * A mask represents a specific segmented region on an image.
 * @param {object} req - Express request object (contains body data).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const createMask = async (req:any, res:any, next:any) => {
    // Extract required data from the request body.
    const segmented_part = req.body.segmented_part; // The data representing the mask geometry/area.
    const user_id = req.body.user_id;             // The ID of the user who created the mask.
    const image_id = req.body.image_id;           // The ID of the image this mask applies to (foreign key).

    // Input validation: Ensure the core mask data is present.
    if (!segmented_part){
        // Return a 400 Bad Request if the essential field is missing.
        return handleResponse(res, 400, "Missing requires fields", segmented_part);
    }

    try{
        // Call the service to persist the new mask data in the database.
        const newMask = await createMaskService(segmented_part, user_id, image_id);
        
        // Respond with a 201 Created status upon successful creation.
        handleResponse(res, 201, "Mask created successfully", newMask);

    }catch(err){
        // Pass any errors to the Express error handler middleware.
        next(err);
    }
};

/**
 * @async
 * @function getAllMasksByImageId
 * @description Controller to retrieve all mask records associated with a specific image ID.
 * @param {object} req - Express request object (contains image ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getAllMasksByImageId = async (req:any, res:any, next:any) => {
    // Extract the image ID from the route parameters.
    const image_id = req.params.id;
    
    try{
        // Call the service to fetch all masks for the given image ID.
        const masks = await getAllMasksByImageIdService(image_id);
        
        // Respond with a 200 OK status and the list of masks.
        handleResponse(res, 200, "Masks retrived succesfully", masks);
    }catch(err){
        next(err);
    }
};

/**
 * @async
 * @function getMaskById
 * @description Controller to retrieve a single mask record by its primary key ID.
 * @param {object} req - Express request object (contains mask ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getMaskById = async (req:any, res:any, next:any) => {
    try{
        // Fetch the specific mask using the ID from request parameters.
        const mask = await getMaskByIdService(req.params.id);
        
        // Check if the mask was found. If not, return a 404 Not Found response.
        if (!mask) return handleResponse(res, 404, "Mask not Found");
        
        // Respond with a 200 OK status and the mask data.
        handleResponse(res, 200, "Mask retreived successfully", mask);
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function updateMask
 * @description Controller to handle the update of an existing mask record by its ID.
 * Only allows updating the `segmented_part` (the mask's geometry/data).
 * @param {object} req - Express request object (contains ID in params and update data in body).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const updateMask = async (req:any, res:any, next:any) => {
    // Extract the field to be updated.
    const segmented_part = req.body.segmented_part;

    // Input validation: Ensure the core mask data for the update is present.
    if (!segmented_part){
        return handleResponse(res, 400, "Missing requires fields", segmented_part);
    }
    
    try{
        // Call the service to update the mask using its ID and the new data.
        const updatedMask = await updateMaskService(segmented_part, req.params.id);
        
        // Check if the update affected a record (i.e., if the mask ID was found).
        if (!updatedMask) return handleResponse(res, 404, "Mask not Found");
        
        // Respond with a 200 OK status and the updated mask data.
        handleResponse(res, 200, "Mask updated successfully", updatedMask);
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function deleteMask
 * @description Controller to handle the deletion of a mask record by its ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const deleteMask = async (req:any, res:any, next:any) => {
    try{
        // Call the service to delete the mask record.
        const deletedMask = deleteMaskService(req.params.id);
        
        // Check if a mask was actually deleted (if the ID existed).
        if (!deletedMask) return handleResponse(res, 404, "Mask not found");
        
        // Respond with a 200 OK status and the deleted mask data.
        handleResponse(res, 200, "Mask deleted successfully", deletedMask);

    }catch(err){
        next(err);
    }
};