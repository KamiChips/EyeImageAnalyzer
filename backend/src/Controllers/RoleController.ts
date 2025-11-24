import { createRoleService, deleteRoleService, getAllRolesService, updateRoleService, getRoleByIdService } from "../Models/Role.js";

// standardized response function
const handleResponse = (res: any, status: any, message: string, data: any = null) => {
    res.status(status).json({
        status,
        message,
        data,
    });
};

export const createRole = async (req:any, res:any, next:any) => {
    const role_name = req.body.role_name;
    try{
        const newRole = await createRoleService(role_name);
        handleResponse(res, 201, "Role created successfully", newRole);

    }catch(err){
        next(err);
    }
};

export const getAllRoles = async (req:any, res:any, next:any) => {
    try{
        const roles = await getAllRolesService();
        handleResponse(res, 200, "Roles retrived succesfully", roles);
    }catch(err){
        next(err);
    }
};

export const getRoleById = async (req:any, res:any, next:any) => {
    try{
        const role = await getRoleByIdService(req.params.id);
        if (!role) return handleResponse(res, 404, "Role not Found");
        handleResponse(res, 200, "Role retreived successfully", role);
    }catch(err){
        next(err);
    }
}

export const updateRole = async (req:any, res:any, next:any) => {
    const name = req.body.role_name;
    try{
        const updatedRole = await updateRoleService(req.params.id, name);
        if (!updatedRole) return handleResponse(res, 404, "Role not Found");
        handleResponse(res, 200, "Role updated successfully", updatedRole);
    }catch(err){
        next(err);
    }
}

export const deleteRole = async (req:any, res:any, next:any) => {
    try{
        const deletedRole = deleteRoleService(req.params.id);
        if (!deletedRole) return handleResponse(res, 404, "Role not found");
        handleResponse(res, 200, "Role deleted successfully", deletedRole);

    }catch(err){
        next(err);
    }
};