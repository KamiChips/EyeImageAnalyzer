// Import service functions for managing the many-to-many relationship between Users and Roles (UserRole model).
import { 
    assignRoleToUserService, 
    getRolesByUserService, 
    revokeRoleFromUserService,
    getUsersByRoleService
} from "../Models/UserRole.js";

// Import the utility function for standardized HTTP response handling.
import handleResponse from "../Middlewares/responseHandler.js";

/**
 * @async
 * @function assignRoleToUser
 * @description Controller to assign a specific role to a user.
 * This creates a record in the UserRole junction table, establishing an association for RBAC.
 * @param {object} req - Express request object (contains user_id and role_id in body).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const assignRoleToUser = async (req:any, res:any, next:any) => {
    // Extract the IDs required for the assignment from the request body.
    const {user_id, role_id} = req.body;

    // Input validation: Ensure both IDs are provided.
    if (!user_id || !role_id) {
        // Return a 400 Bad Request if essential fields are missing.
        return handleResponse(res, 400, "Missing user id or role id", {user_id, role_id});
    }

    try{
        // Call the service to create the new user-role association.
        const userRole = await assignRoleToUserService(role_id, user_id);
        
        // Respond with a 201 Created status upon successful assignment.
        handleResponse(res, 201, "Role assigned to user succesfully", userRole);
    }catch(err){
        // Pass any service/database errors (e.g., trying to assign an existing role) to the error handler.
        next(err);
    }
};

/**
 * @async
 * @function getUserRoles
 * @description Controller to retrieve all roles currently assigned to a specific user ID.
 * @param {object} req - Express request object (contains user ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getUserRoles = async (req:any, res:any, next:any) =>{
    // Extract the user ID from the route parameters.
    const user_id = req.params.id;

    // Input validation: Ensure the user ID is provided.
    if (!user_id) {
        return handleResponse(res, 400, "Missing user id", null);
    }

    try {
        // Call the service to fetch the roles associated with the user ID.
        const userRoles = await getRolesByUserService(user_id);
        
        // Respond with a 200 OK status and the list of roles.
        handleResponse(res, 200, "User roles fetched succesfully", userRoles);
    } catch (err) {
        next(err);
    }
}

/**
 * @async
 * @function getRoleUsers
 * @description Controller to retrieve all users who possess a specific role ID.
 * This is the reverse lookup for the UserRole relationship.
 * @param {object} req - Express request object (contains role ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getRoleUsers = async (req:any, res:any, next:any) =>{
    // Extract the role ID from the route parameters. Note the variable name 'rol_id'.
    const rol_id = req.params.id;

    // Input validation: Ensure the role ID is provided.
    if (!rol_id) {
        return handleResponse(res, 400, "Missing role id", null);
    }

    try {
        // Call the service to fetch users linked to the specified role ID.
        const users = await getUsersByRoleService(rol_id);
        
        // Respond with a 200 OK status and the list of users.
        handleResponse(res, 200, `User with ${rol_id} role fetched succesfully`, users);
    } catch (err) {
        next(err);
    }
}

/**
 * @async
 * @function revokeRole
 * @description Controller to remove a role assignment from a user.
 * This deletes the corresponding record from the UserRole junction table.
 * @param {object} req - Express request object (contains user_id and role_id in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const revokeRole = async (req:any, res:any, next:any) =>{
    // Extract the user ID and role ID from the route parameters.
    const {user_id, role_id} = req.params;

    // Input validation: Ensure both IDs are provided.
    if (!user_id || !role_id) {
        return handleResponse(res, 400, "Missing user id or role id", {user_id, role_id});
    }

    try {
        // Call the service to delete the specific user-role association.
        const success = await revokeRoleFromUserService(user_id, role_id);
        
        // Respond with a 200 OK status and the result of the revocation operation.
        handleResponse(res, 200, "Role revoked succesfully", success);
    } catch (error) {
        next(error);
    }
}