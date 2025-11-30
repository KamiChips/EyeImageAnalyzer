import { createImageService, updateImageService, deleteImageService, getAllImagesService, getImageByIdService, getImagesByKeyIdService, getImagesByUserIdService} from "../Models/Image.js";
import handleResponse from "../Middlewares/responseHandler.js";

export const createImage = async (req:any, res:any, next:any) => {
    const taken_date = req.body.taken_date;
    const taken_eye = req.body.taken_eye;
    const diagnosis = req.body.diagnosis;
    const url_s3 = req.body.url_s3;
    const file_format = req.body.file_format;
    const user_id = req.body.user_id;
    const key_id = req.body.key_id;

    try{
        const newImage = await createImageService(taken_date, taken_eye, diagnosis, url_s3, file_format, user_id, key_id);
        handleResponse(res, 201, "Image created successfully", newImage);

    }catch(err){
        next(err);
    }
};

export const getAllImages = async (req:any, res:any, next:any) => {
    try{
        const images = await getAllImagesService();
        handleResponse(res, 200, "Images retrived succesfully", images);
    }catch(err){
        next(err);
    }
};

export const getImageById = async (req:any, res:any, next:any) => {
    try{
        const image = await getImageByIdService(req.params.id);
        if (!image) return handleResponse(res, 404, "Image not Found");
        handleResponse(res, 200, "Image retreived successfully", image);
    }catch(err){
        next(err);
    }
}

export const getImageByUserId = async (req:any, res:any, next:any) => {
    try {
        const images = await getImagesByUserIdService(req.params.id);
        handleResponse(res, 200, `Images for user ${req.params.id} fetched succesfully`, images);
    } catch (error) {
        next(error);
    }
}

export const getImageByKeyId = async (req:any, res:any, next:any) => {
    try {
        const images = await getImagesByKeyIdService(req.params.id);
        handleResponse(res, 200, `Images for key ${req.params.id} fetched succesfully`, images);
    } catch (error) {
        next(error);
    }
}

export const updateImage = async (req:any, res:any, next:any) => {
    const taken_date = req.body.taken_date;
    const taken_eye = req.body.taken_eye;
    const diagnosis = req.body.diagnosis;
    const url_s3 = req.body.url_s3;
    const file_format = req.body.file_format;
    const user_id = req.body.user_id;
    const key_id = req.body.key_id;
    try{
        const updatedRole = await updateImageService(req.params.id, taken_date, taken_eye, diagnosis, url_s3, file_format, user_id, key_id);
        if (!updatedRole) return handleResponse(res, 404, "Role not Found");
        handleResponse(res, 200, "Role updated successfully", updatedRole);
    }catch(err){
        next(err);
    }
}

export const deleteImage = async (req:any, res:any, next:any) => {
    try{
        const deletedImg = deleteImageService(req.params.id);
        if (!deletedImg) return handleResponse(res, 404, "Image not found");
        handleResponse(res, 200, "Image deleted successfully", deletedImg);

    }catch(err){
        next(err);
    }
};