import { createMaskService, updateMaskService, deleteMaskService, getAllMasksByImageIdService, getMaskByIdService} from "../Models/Mask.js";
import handleResponse from "../Middlewares/responseHandler.js";

export const createMask = async (req:any, res:any, next:any) => {
    const segmented_part = req.body.segmented_part;
    const user_id = req.body.user_id;
    const image_id = req.body.image_id;

    if (!segmented_part){
        return handleResponse(res, 400, "Missing requires fields", segmented_part);
    }

    try{
        const newMask = await createMaskService(segmented_part, user_id, image_id);
        handleResponse(res, 201, "Mask created successfully", newMask);

    }catch(err){
        next(err);
    }
};

export const getAllMasksByImageId = async (req:any, res:any, next:any) => {
    const image_id = req.params.id;
    try{
        const masks = await getAllMasksByImageIdService(image_id);
        handleResponse(res, 200, "Masks retrived succesfully", masks);
    }catch(err){
        next(err);
    }
};

export const getMaskById = async (req:any, res:any, next:any) => {
    try{
        const mask = await getMaskByIdService(req.params.id);
        if (!mask) return handleResponse(res, 404, "Mask not Found");
        handleResponse(res, 200, "Mask retreived successfully", mask);
    }catch(err){
        next(err);
    }
}

export const updateMask = async (req:any, res:any, next:any) => {
    const segmented_part = req.body.segmented_part;

    if (!segmented_part){
        return handleResponse(res, 400, "Missing requires fields", segmented_part);
    }
    
    try{
        const updatedMask = await updateMaskService(segmented_part, req.params.id);
        if (!updatedMask) return handleResponse(res, 404, "Mask not Found");
        handleResponse(res, 200, "Mask updated successfully", updatedMask);
    }catch(err){
        next(err);
    }
}

export const deleteMask = async (req:any, res:any, next:any) => {
    try{
        const deletedMask = deleteMaskService(req.params.id);
        if (!deletedMask) return handleResponse(res, 404, "Mask not found");
        handleResponse(res, 200, "Mask deleted successfully", deletedMask);

    }catch(err){
        next(err);
    }
};