// Import service functions for CRUD and query operations from the Image model.
import { 
    createImageService, 
    updateImageService, 
    deleteImageService, 
    getAllImagesService, 
    getImageByIdService, 
    getImagesByKeyIdService, 
    getImagesByUserIdService
} from "../Models/Image.js";

// Import the utility function for standardized HTTP response handling.
import handleResponse from "../Middlewares/responseHandler.js";

/**
 * @async
 * @function createImage
 * @description Controller to handle the creation of a new image record.
 * Extracts image details from the request body and calls the corresponding service function.
 * @param {object} req - Express request object (contains body data).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const createImage = async (req:any, res:any, next:any) => {
    // Destructure properties from the request body for clarity and use in the service call.
    const taken_date = req.body.taken_date;
    const taken_eye = req.body.taken_eye;
    const diagnosis = req.body.diagnosis;
    const url_s3 = req.body.url_s3; // S3 URL where the image file is stored.
    const file_format = req.body.file_format;
    const user_id = req.body.user_id; // Foreign key linking to the user who uploaded the image.
    const key_id = req.body.key_id; // Foreign key linking to a related key/session entity.

    try{
        // Call the service to persist the new image data in the database.
        const newImage = await createImageService(taken_date, taken_eye, diagnosis, url_s3, file_format, user_id, key_id);
        
        // Respond with a 201 Created status upon successful creation.
        handleResponse(res, 201, "Image created successfully", newImage);

    }catch(err){
        // Pass any errors to the Express error handler middleware.
        next(err);
    }
};

/**
 * @async
 * @function getAllImages
 * @description Controller to retrieve all image records from the database.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getAllImages = async (req:any, res:any, next:any) => {
    try{
        // Call the service to fetch all images.
        const images = await getAllImagesService();
        
        // Respond with a 200 OK status and the list of images.
        handleResponse(res, 200, "Images retrived succesfully", images);
    }catch(err){
        next(err);
    }
};

/**
 * @async
 * @function getImageById
 * @description Controller to retrieve a single image record by its primary key ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getImageById = async (req:any, res:any, next:any) => {
    try{
        // Extract ID from request parameters and fetch the specific image.
        const image = await getImageByIdService(req.params.id);
        
        // Check if the image was found. If not, return a 404 Not Found response.
        if (!image) return handleResponse(res, 404, "Image not Found");
        
        // Respond with a 200 OK status and the image data.
        handleResponse(res, 200, "Image retreived successfully", image);
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function getImageByUserId
 * @description Controller to retrieve all image records associated with a specific user ID.
 * @param {object} req - Express request object (contains user ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getImageByUserId = async (req:any, res:any, next:any) => {
    try {
        // Fetch images linked to the user ID provided in the route parameters.
        const images = await getImagesByUserIdService(req.params.id);
        
        // Respond with a 200 OK status and the list of images.
        handleResponse(res, 200, `Images for user ${req.params.id} fetched succesfully`, images);
    } catch (error) {
        next(error);
    }
}

/**
 * @async
 * @function getImageByKeyId
 * @description Controller to retrieve all image records associated with a specific key ID.
 * @param {object} req - Express request object (contains key ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getImageByKeyId = async (req:any, res:any, next:any) => {
    try {
        // Fetch images linked to the key ID provided in the route parameters.
        const images = await getImagesByKeyIdService(req.params.id);
        
        // Respond with a 200 OK status and the list of images.
        handleResponse(res, 200, `Images for key ${req.params.id} fetched succesfully`, images);
    } catch (error) {
        next(error);
    }
}

/**
 * @async
 * @function updateImage
 * @description Controller to handle the update of an existing image record by its ID.
 * Extracts updated fields from the request body.
 * @param {object} req - Express request object (contains ID in params and update data in body).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const updateImage = async (req:any, res:any, next:any) => {
    // Destructure properties from the request body for the update operation.
    const taken_date = req.body.taken_date;
    const taken_eye = req.body.taken_eye;
    const diagnosis = req.body.diagnosis;
    const url_s3 = req.body.url_s3;
    const file_format = req.body.file_format;
    const user_id = req.body.user_id;
    const key_id = req.body.key_id;
    
    try{
        // Call the service to update the image.
        const updatedImage = await updateImageService(req.params.id, taken_date, taken_eye, diagnosis, url_s3, file_format, user_id, key_id);
        
        // Check if the update was successful (i.e., if the record was found).
        if (!updatedImage) return handleResponse(res, 404, "Image not Found"); 
        
        handleResponse(res, 200, "Image updated successfully", updatedImage); 
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function deleteImage
 * @description Controller to handle the deletion of an image record by its ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const deleteImage = async (req:any, res:any, next:any) => {
    try{
        // Call the service to delete the image record.
        const deletedImg = deleteImageService(req.params.id);
        
        // Check if the deletion was successful.
        if (!deletedImg) return handleResponse(res, 404, "Image not found");
        
        // Respond with a 200 OK status and the deleted image data.
        handleResponse(res, 200, "Image deleted successfully", deletedImg);

    }catch(err){
        next(err);
    }
};