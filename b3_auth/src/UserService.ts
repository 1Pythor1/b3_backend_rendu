import { MongoUserRepository } from "./DAL/MongoUserRepository.ts";
import type { UserInput } from "./DAL/User/UserInput.js";
import type { UserOutput } from "./DAL/User/UserOutput.js";

import { Credential } from "./DAL/User/Credential.ts";

export class UserService{    
    private readonly _repoUser: MongoUserRepository;    

    public constructor(repoUser: MongoUserRepository){        
        this._repoUser = repoUser;        
    } 

    public async create(user: UserInput): Promise<UserOutput> {        
        return await this._repoUser.create(user);       
    }

    public async login(credential: Credential): Promise<UserOutput> {   
        const user: UserOutput = await this._repoUser.getByEmail(credential.login)
        if(user.password != credential.password)
            throw new Error("Password invalid")
        return user;       
    }
       
}