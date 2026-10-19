import * as bcrypt from 'bcrypt'; 

// A higher cost factor means more security but takes longer to compute. 
// 10 to 12 rounds is standard for production.
const SALT_ROUNDS = 10; //


const hashPassword = async (password: string) : Promise<string>  => {
      return await bcrypt.hash(password, SALT_ROUNDS); 
}


const verifyPassword = async (password: string, hash: string): Promise<boolean>  => {
    return await bcrypt.compare(password, hash)
}


export {hashPassword, verifyPassword}