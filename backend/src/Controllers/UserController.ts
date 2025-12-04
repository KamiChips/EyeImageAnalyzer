// Import service functions for CRUD and status-specific operations from the User model.
import { 
    createUserService, 
    getAllUsersService, 
    getUserByIdService, 
    updateUserService, 
    deleteUserService, 
    getUserByEmailService, 
    activateUserService, 
    deactivateUserService, 
    getAllActiveUsersService, 
    getAllUnactiveUsersService 
} from "../Models/User.js";

// Import the utility function for standardized HTTP response handling.
import handleResponse from "../Middlewares/responseHandler.js";

// Import libraries for password hashing and JSON Web Token (JWT) management.
import * as bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// Import service for retrieving user role information for JWT generation.
import { getUserRoleNamesService } from "../Models/UserRole.js";
import { getAllRolesService } from "../Models/Role.js";
import { assignRoleToUserService } from "../Models/UserRole.js";

// Asynchronously generate a salt for password hashing with a complexity factor of 10.
// This is done once at startup for efficiency.
const salt = await bcrypt.genSalt(10);

/**
 * @async
 * @function signup
 * @description Controller for user registration.
 * Handles input validation, checks for existing users, hashes the password, and creates the new user record.
 * @param {object} req - Express request object (contains name, lastname, email, passwordHash in body).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const signup = async (req:any, res:any, next:any) => {
    // Extraemos también el 'role'
    const name = req.body.name;
    const lastname = req.body.lastname;
    const email = req.body.email;
    const password = req.body.passwordHash;
    const roleName = req.body.role; // <--- NUEVO CAMPO ESPERADO (ej: "Clínico")

    if (!name || !lastname || !email || !password || !roleName){
        return handleResponse(res, 400, "Missing required fields (including role)", {name, lastname, email, password, roleName});
    }

    try{
        const existingUser = await getUserByEmailService(email);
        if (existingUser){
            return handleResponse(res, 409, "User with this email already exists");
        }

        const hashedPassword = await bcrypt.hash(password, salt);

        // 1. CREAR EL USUARIO
        const newUser = await createUserService(name, lastname, email, hashedPassword);
        
        // 2. BUSCAR EL ID DEL ROL SELECCIONADO
        // Obtenemos todos los roles de la BD para encontrar el ID correcto
        const allRoles = await getAllRolesService();
        // Buscamos el rol que coincida con el nombre (ej: "Clínico" o "Investigador")
        const selectedRole = allRoles.find((r: any) => r.role_name === roleName);

        if (selectedRole) {
             // 3. ASIGNAR EL ROL AL USUARIO
             // Usamos el ID del usuario recién creado y el ID del rol encontrado
             await assignRoleToUserService(selectedRole.role_id, newUser.user_id);
        } else {
            console.warn(`Rol '${roleName}' no encontrado. El usuario se creó sin rol.`);
        }

        // Devolvemos éxito
        handleResponse(res, 201, "User created and role assigned successfully", newUser);

    }catch(err){
        next(err);
    }
};

/**
 * @async
 * @function login
 * @description Controller for user authentication.
 * Verifies credentials, retrieves user roles, and generates a JWT token upon successful login.
 * @param {object} req - Express request object (contains email and password in body).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const login = async (req:any, res:any, next:any) => {
    const {email, password} = req.body; // Destructure credentials from the request body.
    
    // Input validation: Ensure both email and password are provided.
    if (!email || !password){
        return handleResponse(res, 400, "Missing requires fields", {email, password});
    }

    try {
        // 1. Retrieve the user record by email.
        const user = await getUserByEmailService(email);
        if (!user){
            // If no user is found, respond with a generic 401 Unauthorized message for security.
            return handleResponse(res, 401, "Invalid credentials");
        }
        
        // 2. Compare the provided plain text password with the stored hash.
        const isMatch = await bcrypt.compare(password, user.passwordhash);
        if (!isMatch){
            // If passwords do not match, respond with a generic 401 Unauthorized message.
            return handleResponse(res, 401, "Invalid credentials");
        }

        // 3. Fetch the user's assigned roles for inclusion in the token payload (RBAC).
        const userRoles = await getUserRoleNamesService(user.user_id);

        // 4. Generate a JWT token containing essential user information and roles.
        const token = jwt.sign(
            { userId : user.user_id, email: user.email, roles: userRoles},
            process.env.JWT_SECRET!, // Secret key for signing the token (must be secure).
            { expiresIn: '1d' }      // Token expiration set to 1 day.
        );

        // 5. Respond with a 200 OK status, the token, and the user's data.
        return handleResponse(res, 200, "Login successful", { token, user });

        
        
    } catch (error) {
        next(error);
    }
}

/**
 * @async
 * @function getAllUsers
 * @description Controller to retrieve all user records.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getAllUsers = async (req:any, res:any, next:any) => {
    try{
        const users = await getAllUsersService();
        handleResponse(res, 200, "Users retrived succesfully", users);
    }catch(err){
        next(err);
    }
};

/**
 * @async
 * @function getUserById
 * @description Controller to retrieve a single user record by primary key ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getUserById = async (req:any, res:any, next:any) => {
    try{
        const user = await getUserByIdService(req.params.id);
        if (!user) return handleResponse(res, 404, "User not Found");
        handleResponse(res, 200, "User retreived successfully", user);
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function updateUser
 * @description Controller to handle the update of an existing user's details, including re-hashing the password if provided.
 * @param {object} req - Express request object (contains ID in params and update data in body).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const updateUser = async (req:any, res:any, next:any) => {
    // Extract update data from the request body.
    const name = req.body.name;
    const lastname = req.body.lastname;
    const email = req.body.email;
    const password = req.body.passwordHash; // Again, the plain text password input.

    // Input validation: Ensure all required fields for update are present.
    if (!name || !lastname || !email || !password){
        return handleResponse(res, 400, "Missing requires fields", {name, lastname, email, password});
    }

    try{
        // Security check: Verify if the new email is already in use by another user (should be unique).
        const existingUser =await getUserByEmailService(email);
        if (existingUser && existingUser.user_id !== req.params.id){
            return handleResponse(res, 409, "User with this email already exists");
        }

        // Hash the potentially new password before storage.
        const hashedPassword = await bcrypt.hash(password, salt);

        // Call the service to update the user record.
        const updatedUser = await updateUserService(req.params.id, name, lastname, email, hashedPassword);
        
        // Check if the record was found and updated.
        if (!updatedUser) return handleResponse(res, 404, "User not Found");
        
        // Respond with a 200 OK status and the updated user data.
        handleResponse(res, 200, "User updated successfully", updatedUser);
    }catch(err){
        next(err);
    }
}

/**
 * @async
 * @function deleteUser
 * @description Controller to handle the hard deletion of a user record by its ID.
 * @param {object} req - Express request object (contains ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const deleteUser = async (req:any, res:any, next:any) => {
    try{
        // Call the service to delete the user record.
        const deletedUser = await deleteUserService(req.params.id);
        
        // Check if a user was actually deleted.
        if (!deletedUser) return handleResponse(res, 404, "User not found");
        
        // Respond with a 200 OK status upon successful deletion.
        handleResponse(res, 200, "User deleted successfully", deletedUser);

    }catch(err){
        next(err);
    }
};

/**
 * @async
 * @function getAllActiveUsers
 * @description Controller to retrieve all user records marked as active.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getAllActiveUsers = async (req:any, res:any, next:any) => {
    try{
        // Fetch users where the 'active' flag is true.
        const activeUsers = await getAllActiveUsersService();
        
        // Check if the list is empty and respond with 200 with an empty array.
        if (!activeUsers) return handleResponse(res, 200, "No active users found", []); 
        
        handleResponse(res, 200, "Users retreived successfully", activeUsers);

    }catch(err){
        next(err);
    }
}; 

/**
 * @async
 * @function getAllUnactiveUsers
 * @description Controller to retrieve all user records marked as inactive (deactivated/suspended).
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const getAllUnactiveUsers = async (req:any, res:any, next:any) => {
    try{
        // Fetch users where the 'is_active' flag is false.
        const unactiveUsers = await getAllUnactiveUsersService();
        
        if (!unactiveUsers) return handleResponse(res, 200, "No unactive users found", []); 
        
        handleResponse(res, 200, "Users retreived successfully", unactiveUsers);

    }catch(err){
        next(err);
    }
}; 

/**
 * @async
 * @function activateUser
 * @description Controller to change a user's status to active (active = true).
 * @param {object} req - Express request object (contains user ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const activateUser = async (req:any, res:any, next:any) => {
    try{
        // Call the service to update the user's active status.
        const activatedUser = await activateUserService(req.params.id);
        
        if (!activatedUser) return handleResponse(res, 404, "User not found");
        
        // Respond with success and the activated user data.
        handleResponse(res, 200, "User activated successfully", activatedUser);

    }catch(err){
        next(err);
    }
}; 

/**
 * @async
 * @function deactivateUser
 * @description Controller to change a user's status to inactive (active = false).
 * @param {object} req - Express request object (contains user ID in params).
 * @param {object} res - Express response object.
 * @param {function} next - Express next middleware function for error handling.
 */
export const deactivateUser = async (req:any, res:any, next:any) => {
    try{
        // Call the service to update the user's active status.
        const deactivatedUser = await deactivateUserService(req.params.id);
        
        if (!deactivatedUser) return handleResponse(res, 404, "User not found");
        
        // Respond with success and the deactivated user data.
        handleResponse(res, 200, "User deactivated successfully", deactivatedUser);

    }catch(err){
        next(err);
    }
};