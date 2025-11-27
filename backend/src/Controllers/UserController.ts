import { createUserService, getAllUsersService, getUserByIdService, updateUserService, deleteUserService } from "../Models/User.js";
import handleResponse from "../Middlewares/responseHandler.js";
import * as bcrypt from 'bcrypt';

// cost factor: number of hashing rounds
const saltRounds = 10;



export const createUser = async (req:any, res:any, next:any) => {
    const name = req.body.name;
    const lastname = req.body.lastname;
    const email = req.body.email;
    const passwordHash = req.body.passwordHash;
    try{

        // generate password hash
        const hashedPassword = await bcrypt.hash(passwordHash, saltRounds);

        const newUser = await createUserService(name, lastname, email, hashedPassword);
        handleResponse(res, 201, "User created successfully", newUser);

    }catch(err){
        next(err);
    }
};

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
    const passwordHash = req.body.passwordHash;
    try{

        // generate password hash
        const hashedPassword = await bcrypt.hash(passwordHash, saltRounds);

        const updatedUser = await updateUserService(req.params.id, name, lastname, email, hashedPassword);
        if (!updatedUser) return handleResponse(res, 404, "User not Found");
        handleResponse(res, 200, "User updated successfully", updatedUser);
    }catch(err){
        next(err);
    }
}

export const deleteUser = async (req:any, res:any, next:any) => {
    try{
        const deletedUser = deleteUserService(req.params.id);
        if (!deletedUser) return handleResponse(res, 404, "User not found");
        handleResponse(res, 200, "User deleted successfully", deletedUser);

    }catch(err){
        next(err);
    }
};