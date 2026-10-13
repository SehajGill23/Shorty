import type { HydratedDocument } from "mongoose";

//custom type
type User = {
    name: string;
    email: string;
    password: string;
};

//HashMap
const sessionIdToUserMap = new Map< string, HydratedDocument<User>>();

const setUser = (id: string, user: HydratedDocument<User>) => {
    return sessionIdToUserMap.set(id, user)
}

const getUser = (id: string) => {
    console.log(id)
    return sessionIdToUserMap.get(id)
}

export {
    setUser,
    getUser
}