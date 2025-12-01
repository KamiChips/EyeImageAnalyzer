// Import service functions for CRUD and query operations from the Image model.
import { 
    uploadImageService, 
    updateImageService, 
    deleteImageService, 
    getAllImagesService, 
    getImageByIdService, 
    getImagesByKeyIdService, 
    getImagesByUserIdService
} from "../Models/Image.js";

import {upload} from "../Middlewares/multerMiddleWare.js";
import { uploadImageToS3, deleteImageFromS3 } from '../Services/s3UploadService.js';

// Import the utility function for standardized HTTP response handling.
import handleResponse from "../Middlewares/responseHandler.js";

/**
 * @async
 * @function uploadImage
 * @description Controller to handle the creation of a new image record.
 * Extracts image details from the request body and calls the corresponding service function.
 * @param {object} req - Express request object (contains body data).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const uploadImage = [

    // Multer middleware runs first to process the file
    upload,

    // Controller logic runs after file is processed
    async (req:any, res:any, next:any) => {

        // req.file holds the file buffer
        const file = req.file;
        if (!file) {
            return handleResponse(res, 400, "No file uploaded");
        }
        // Destructure properties from the request body for clarity and use in the service call.
        const {taken_date, taken_eye, diagnosis} = req.body;
        const user_id = req.body.user_id; // Foreign key linking to the user who uploaded the image.
        const key_id = req.body.key_id; // Foreign key linking to a related key/session entity.
        

        try{
            // Upload the file to S3
            const uploadResult = await uploadImageToS3(file);

            // Call the service to persist the new image data in the database.
            const newImage = await uploadImageService(taken_date, taken_eye, diagnosis, uploadResult.url_s3, uploadResult.fileFormat, user_id, key_id);
            
            // Respond with a 201 Created status upon successful creation.
            handleResponse(res, 201, "Image uploaded successfully", newImage);

        }catch(err){
            // Pass any errors to the Express error handler middleware.
            next(err);
        }
    }
];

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

export const updateImage = [
    // Run Multer to process the file (if one is included in the request)
    upload, 

    async (req: any, res: any, next: any) => {
        const imageId = req.params.id;
        const file = req.file; // New file buffer, if uploaded

        // Destructure all possible metadata fields from the body
        const { taken_date, taken_eye, diagnosis} = req.body;
        
        // Variables to hold the new S3 data, initialized
        let new_url_s3 = ''; 
        let new_file_format = '';

        try {
            // Get the current image record to check existence and retrieve old S3 key
            const currentImage = await getImageByIdService(imageId);

            if (!currentImage) {
                // If Multer processed a file, it's already in memory. This error stops execution.
                return handleResponse(res, 404, "Image not Found"); 
            }

            // Handle File Replacement Logic (if a new file is present)
            if (file) {
                // Delete the old file from S3
                if (currentImage.key) {
                     await deleteImageFromS3(currentImage.key);
                }

                // Upload the new file to S3
                const uploadResult = await uploadImageToS3(file);
                
                // C. Update the variables used for the database update
                new_url_s3 = uploadResult.url_s3;
                new_file_format = uploadResult.fileFormat || currentImage.file_format; // Ensure file format is set
            }

            // 4. Call the service to update the metadata and/or S3 references
            const updatedImage = await updateImageService(
                imageId, 
                taken_date || currentImage.taken_date, // Use old data if not provided
                taken_eye || currentImage.taken_eye,
                diagnosis || currentImage.diagnosis,
                new_url_s3 || currentImage.url_s3,
                new_file_format || currentImage.file_format,
            );
            
            return handleResponse(res, 200, "Image updated successfully", updatedImage); 
            
        } catch(err) {
            next(err);
        }
    }
];

/**
 * @async
 * @function deleteImage
 * @description Controller to handle the deletion of an image record by its ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const deleteImage = async (req:any, res:any, next:any) => {

    const imageId = req.params.id;

    try{

        // Get the image record to retrieve the S3 key
        const imageToDelete = await getImageByIdService(imageId); 
        if (!imageToDelete) {
            return handleResponse(res, 404, "Image not Found");
        }

        // Delete the file from S3 using the stored key
        await deleteImageFromS3(imageToDelete.key);

        // Call the service to delete the metadata from the database.
        const deletedImg = deleteImageService(imageId);
        
        // Check if the deletion was successful.
        if (!deletedImg) return handleResponse(res, 404, "Image not found");
        
        // Respond with a 200 OK status and the deleted image data.
        handleResponse(res, 200, "Image deleted successfully", deletedImg);

    }catch(err){
        next(err);
    }
};