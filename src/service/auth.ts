import type { HydratedDocument } from "mongoose";
import jwt from 'jsonwebtoken';
import 'dotenv/config';


const JWT_SECRET: string | undefined = process.env.JWT_SECRET;

//custom type
type User = {
    name: string;
    email: string;
    password: string;
    role: string
};

//jwt payload
// type payload = {
//     id: HydratedDocument<User>
//     email: string
// }

//HashMap
// const sessionIdToUserMap = new Map< string, HydratedDocument<User>>();

const setUser = (user: HydratedDocument<User>) => {

    // return sessionIdToUserMap.set(id, user). -> This is stetful auth we are using stateless now via JWT

    const jwtPayload = {
        id: user._id,
        email: user.email,
        role: user.role
    }

    if (!JWT_SECRET) {
        throw new Error('Missing JWT_SECRET environment variable!');
    }

    const token = jwt.sign(jwtPayload, JWT_SECRET, { expiresIn: '1h' }) // expires in an hour
    return token;
}



const getUser = (token: string | undefined) => {

    // return sessionIdToUserMap.get(id)

    if (!token) return null
    
    if (!JWT_SECRET) {
        throw new Error('Missing JWT_SECRET environment variable!');
    }

    try {
        const verifyToken = jwt.verify(token, JWT_SECRET)
        return verifyToken;
    } 
    catch(err) {
        return null
    }
}

export {
    setUser,
    getUser
}