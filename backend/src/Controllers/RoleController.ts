// Import service functions for CRUD operations on the Role model.
import { 
    createRoleService, 
    deleteRoleService, 
    getAllRolesService, 
    updateRoleService, 
    getRoleByIdService 
} from "../Models/Role.js";

// Import the utility function for standardized HTTP response handling.
import handleResponse from "../Middlewares/responseHandler.js";

/**
 * @async
 * @function createRole
 * @description Controller to handle the creation of a new user role (e.g., 'Admin').
 * This is crucial for Role-Based Access Control (RBAC).
 * @param {object} req - Express request object (contains body data).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const createRole = async (req:any, res:any, next:any) => {
    // Extract the required role name from the request body.
    const role_name = req.body.role_name;

    // Input validation: Ensure the role name is provided.
    if (!role_name){
        // Return a 400 Bad Request if the essential field is missing.
        return handleResponse(res, 400, "Missing requires fields", role_name);
    }

    try{
        // Call the service to persist the new role in the database.
        const newRole = await createRoleService(role_name);
        
        // Respond with a 201 Created status upon successful creation.
        handleResponse(res, 201, "Role created successfully", newRole);

    }catch(err){
        // Pass any service/database errors (e.g., duplicate key violation) to the Express error handler.
        next(err);
    }
};

/**
 * @async
 * @function getAllRoles
 * @description Controller to retrieve all available role records.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getAllRoles = async (req:any, res:any, next:any) => {
    try{
        // Call the service to fetch all roles.
        const roles = await getAllRolesService();
        
        // Respond with a 200 OK status and the list of roles.
        handleResponse(res, 200, "Roles retrived succesfully", roles);
    }catch(err){
        next(err);
    }
};

/**
 * @async
 * @function getRoleById
 * @description Controller to retrieve a single role record by its primary key ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getRoleById = async (req:any, res:any, next:any) => {
    try{
        // Fetch the specific role using the ID from request parameters.
        const role = await getRoleByIdService(req.params.id);
        
        // Check if the role was found. If not, return a 404 Not Found response.
        if (!role) return handleResponse(res, 404, "Role not Found");
        
        // Respond with a 200 OK status and the role data.
        handleResponse(res, 200, "Role retreived successfully", role);
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function updateRole
 * @description Controller to handle the update of an existing role's name.
 * @param {object} req - Express request object (contains ID in params and update data in body).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const updateRole = async (req:any, res:any, next:any) => {
    // Extract the new role name.
    const role_name = req.body.role_name;

    // Input validation: Ensure the new name is provided.
    if (!role_name){
        return handleResponse(res, 400, "Missing requires fields", role_name);
    }

    try{
        // Call the service to update the role using its primary ID and the new name.
        const updatedRole = await updateRoleService(req.params.id, role_name);
        
        // Check if the update affected a record (i.e., if the role ID was found).
        if (!updatedRole) return handleResponse(res, 404, "Role not Found");
        
        // Respond with a 200 OK status and the updated role data.
        handleResponse(res, 200, "Role updated successfully", updatedRole);
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function deleteRole
 * @description Controller to handle the deletion of a role record by its ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const deleteRole = async (req:any, res:any, next:any) => {
    try{
        // Call the service to delete the role record.
        const deletedRole = deleteRoleService(req.params.id);
        
        // Check if a role was actually deleted (if the ID existed).
        if (!deletedRole) return handleResponse(res, 404, "Role not found");
        
        // Respond with a 200 OK status upon successful deletion.
        handleResponse(res, 200, "Role deleted successfully", deletedRole);

    }catch(err){
        next(err);
    }
};