import { assignRoleToUserService, getRolesByUserService, revokeRoleFromUserService } from "../Models/UserRole.js";
import handleResponse from "../Middlewares/responseHandler.js";
import { getUsersByRoleService } from '../Models/UserRole.js';

export const assignRoleToUser = async (req:any, res:any, next:any) => {
    const {user_id, role_id} = req.body;

    if (!user_id || !role_id) {
        handleResponse(res, 400, "Missing user id or role id", {user_id, role_id});
    }

    try{
        const userRole = await assignRoleToUserService(role_id, user_id);
        handleResponse(res, 201, "Role assigned to user succesfully", userRole);
    }catch(err){
        next(err);
    }
};

export const getUserRoles = async (req:any, res:any, next:any) =>{
    const user_id = req.params.id;

    if (!user_id) {
        handleResponse(res, 400, "Missing user id", null);
    }

    try {
        const userRoles = await getRolesByUserService(user_id);
        handleResponse(res, 200, "User roles fetched succesfully", userRoles);
    } catch (err) {
        next(err);
    }
}

export const getRoleUsers = async (req:any, res:any, next:any) =>{
    const rol_id = req.params.id;

    if (!rol_id) {
        handleResponse(res, 400, "Missing role id", null);
    }

    try {
        const users = await getUsersByRoleService(rol_id);
        handleResponse(res, 200, `User with ${rol_id} role fetched succesfully`, users);
    } catch (err) {
        next(err);
    }
}

export const revokeRole = async (req:any, res:any, next:any) =>{
    const {user_id, role_id} = req.params;

    if (!user_id || !role_id) {
        handleResponse(res, 400, "Missing user id or role id", {user_id, role_id});
    }

    try {
        const success = await revokeRoleFromUserService(user_id, role_id);
        handleResponse(res, 200, "Role revoked succesfully", success);
    } catch (error) {
        next(error);
    }
}