import type { UserInput } from "./User/UserInput.ts";
import { UserOutput } from "./User/UserOutput.ts";

import UserModel, { type IUser } from "./UserMongoSchemas.ts";

import type { Role } from "../Role.js";

export class MongoUserRepository{
    private mapper(userDoc: IUser): UserOutput{
        return new UserOutput(
            userDoc.id,
            userDoc.email,
            userDoc.username,
            userDoc.password,
            userDoc.role as Role,
            userDoc.reputation,            
            userDoc.createdAt
        );
    }
  
    public async getByEmail(email: string): Promise<UserOutput>{        
        const userDoc: IUser | null = await (UserModel
            .findOne({email: email})
            .exec());

        if(userDoc == null) 
            throw new Error("id");

        return this.mapper(userDoc) 
    }    

    public async create(user: UserInput): Promise<UserOutput>{
        
        const userDoc: IUser = await UserModel.create(
            {
                username: user.username,
                email: user.email,
                password: user.password,
                role: user.role,
                reputation: user.reputation,
            }
        ); 
        
        console.log(userDoc)
        return this.mapper(userDoc);
    }
}