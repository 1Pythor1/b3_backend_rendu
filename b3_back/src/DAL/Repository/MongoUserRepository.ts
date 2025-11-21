import type { UserInput } from "../../Core/Dto/Dal/User/UserInput.js";
import { UserOutput } from "../../Core/Dto/Dal/User/UserOutput.ts";
import type { IUserRepository } from "../../Core/Interfaces/User/IUserRepository.js";
import UserModel, { type IUser } from "../Models/UserMongoSchemas.ts";
import {InvalideDataException} from "../../Domain/Exceptions/ExInvalideData.ts";
import type { Role } from "../../Domain/Enums/Role.js";

export class MongoUserRepository implements IUserRepository{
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
  
    public async getById(id: string): Promise<UserOutput>{        
        const userDoc: IUser | null = await (UserModel
            .findById(id)
            .exec());

        if(userDoc == null) 
            throw new InvalideDataException("id");

        return this.mapper(userDoc) 
    }    
}