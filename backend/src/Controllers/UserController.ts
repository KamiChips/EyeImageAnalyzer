import { createUserService, getAllUsersService, getUserByIdService, updateUserService, deleteUserService, getUserByEmailService, activateUserService, deactivateUserService, getAllActiveUsersService, getAllUnactiveUsersService } from "../Models/User.js";
import handleResponse from "../Middlewares/responseHandler.js";
import * as bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { getUserRoleNamesService } from "../Models/UserRole.js";

const salt = await bcrypt.genSalt(10);

export const signup = async (req:any, res:any, next:any) => {
    const name = req.body.name;
    const lastname = req.body.lastname;
    const email = req.body.email;
    const password = req.body.passwordHash;

    if (!name || !lastname || !email || !password){
        return handleResponse(res, 400, "Missing requires fields", {name, lastname, email, password});
    }

    try{

        // Check if user already exists
        const existingUser =await getUserByEmailService(email);
        if (existingUser){
            return handleResponse(res, 409, "User with this email already exists");
        }

        // generate password hash
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await createUserService(name, lastname, email, hashedPassword);
        handleResponse(res, 201, "User created successfully", newUser);

    }catch(err){
        next(err);
    }
};

export const login = async (req:any, res:any, next:any) => {
    const {email, password} = req.body;
    
     if (!email || !password){
        return handleResponse(res, 400, "Missing requires fields", {email, password});
    }

    try {

        const user = await getUserByEmailService(email);
        if (!user){
            return handleResponse(res, 401, "Invalid credentials");
        }
        
        const isMatch = await bcrypt.compare(password, user.passwordhash);
        if (!isMatch){
            return handleResponse(res, 401, "Invalid credentials");
        }

        const userRoles = await getUserRoleNamesService(user.user_id);

        const token = jwt.sign(
            { userId : user.user_id, email: user.email, roles: userRoles},
            process.env.JWT_SECRET!,
            { expiresIn: '1d' }
        );

        return handleResponse(res, 200, "Login successful", { token, user });
        
    } catch (error) {
        next(error);
    }
}

export const getAllUsers = async (req:any, res:any, next:any) => {
    try{
        const users = await getAllUsersService();
        handleResponse(res, 200, "Users retrived succesfully", users);
    }catch(err){
        next(err);
    }
};

export const getUserById = async (req:any, res:any, next:any) => {
    try{
        const user = await getUserByIdService(req.params.id);
        if (!user) return handleResponse(res, 404, "User not Found");
        handleResponse(res, 200, "User retreived successfully", user);
    }catch(err){
        next(err);
    }
}

export const updateUser = async (req:any, res:any, next:any) => {
    const name = req.body.name;
    const lastname = req.body.lastname;
    const email = req.body.email;
    const password = req.body.passwordHash;

     if (!name || !lastname || !email || !password){
        return handleResponse(res, 400, "Missing requires fields", {name, lastname, email, password});
    }

    try{

        // Check if user already exists
        const existingUser =await getUserByEmailService(email);
        if (existingUser){
            return handleResponse(res, 409, "User with this email already exists");
        }

        // generate password hash
        const hashedPassword = await bcrypt.hash(password, salt);

        const updatedUser = await updateUserService(req.params.id, name, lastname, email, hashedPassword);
        if (!updatedUser) return handleResponse(res, 404, "User not Found");
        handleResponse(res, 200, "User updated successfully", updatedUser);
    }catch(err){
        next(err);
    }
}

export const deleteUser = async (req:any, res:any, next:any) => {
    try{
        const deletedUser = await deleteUserService(req.params.id);
        if (!deletedUser) return handleResponse(res, 404, "User not found");
        handleResponse(res, 200, "User deleted successfully", deletedUser);

    }catch(err){
        next(err);
    }
};

export const getAllActiveUsers = async (req:any, res:any, next:any) => {
    try{
        const activeUsers = await getAllActiveUsersService();
        if (!activeUsers) return handleResponse(res, 404, "No active users found");
        handleResponse(res, 200, "Users retreived successfully", activeUsers);

    }catch(err){
        next(err);
    }
}; 

export const getAllUnactiveUsers = async (req:any, res:any, next:any) => {
    try{
        const unactiveUsers = await getAllUnactiveUsersService();
        if (!unactiveUsers) return handleResponse(res, 404, "No active users found");
        handleResponse(res, 200, "Users retreived successfully", unactiveUsers);

    }catch(err){
        next(err);
    }
}; 

export const activateUser = async (req:any, res:any, next:any) => {
    try{
        const unactiveUser = await activateUserService(req.params.id);
        if (!unactiveUser) return handleResponse(res, 404, "User not found");
        handleResponse(res, 200, "User activated successfully", unactiveUser);

    }catch(err){
        next(err);
    }
}; 

export const deactivateUser = async (req:any, res:any, next:any) => {
    try{
        const activeUser = await deactivateUserService(req.params.id);
        if (!activeUser) return handleResponse(res, 404, "User not found");
        handleResponse(res, 200, "User deactivated successfully", activeUser);

    }catch(err){
        next(err);
    }
};