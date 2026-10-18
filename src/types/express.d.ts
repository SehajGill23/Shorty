// Imports only the TypeScript type from Mongoose.
// HydratedDocument represents a complete Mongoose document.
import type { HydratedDocument } from "mongoose";

// Describes the fields that exist on a user document.
// This is only a TypeScript type; it does not create a MongoDB collection.
type User = {
    name: string;
    email: string;
    password: string;
    role: string
};

// Adds custom type definitions to TypeScript's global type system.
declare global {
    // Express already has a global namespace called Express.
    namespace Express {
        // Extend Express's existing Request interface.
        interface Request {
            // Add our custom user property to req.
            // The ? means user may not exist on every request.
            user?: HydratedDocument<User>;
        }
    }
}

// Makes this file a module.
// This is required when using declare global.
export {};