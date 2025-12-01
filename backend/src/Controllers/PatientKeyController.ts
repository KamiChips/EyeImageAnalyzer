import { createPatientKeyService, updatePatientKeyService, deletePatientKeyService, getAllPatientsKeysService, getPatientKeyByIdService } from "../Models/PatientKey.js";
import handleResponse from "../Middlewares/responseHandler.js";

export const createPatientKey = async (req:any, res:any, next:any) => {
    const secure_key = req.body.secure_key;

    if (!secure_key){
        return handleResponse(res, 400, "Missing requires fields", secure_key);
    }

    try{
        const newKey = await createPatientKeyService(secure_key);
        handleResponse(res, 201, "Patient key created successfully", newKey);

    }catch(err){
        next(err);
    }
};

export const getAllPatientsKeys = async (req:any, res:any, next:any) => {
    try{
        const keys = await getAllPatientsKeysService();
        handleResponse(res, 200, "Keys retrived succesfully", keys);
    }catch(err){
        next(err);
    }
};

export const getPatientKeyById = async (req:any, res:any, next:any) => {
    try{
        const key = await getPatientKeyByIdService(req.params.id);
        if (!key) return handleResponse(res, 404, "Key not Found");
        handleResponse(res, 200, "Key retreived successfully", key);
    }catch(err){
        next(err);
    }
}

export const updatePatientKey = async (req:any, res:any, next:any) => {
    const secure_key = req.body.secure_key;

    if (!secure_key){
        return handleResponse(res, 400, "Missing requires fields", secure_key);
    }

    try{
        const updatedKey = await updatePatientKeyService(req.params.id, secure_key);
        if (!updatedKey) return handleResponse(res, 404, "Key not Found");
        handleResponse(res, 200, "Key updated successfully", updatedKey);
    }catch(err){
        next(err);
    }
}

export const deletePatientKey = async (req:any, res:any, next:any) => {
    try{
        const deletedKey = deletePatientKeyService(req.params.id);
        if (!deletedKey) return handleResponse(res, 404, "Key not found");
        handleResponse(res, 200, "Key deleted successfully", deletedKey);

    }catch(err){
        next(err);
    }
};