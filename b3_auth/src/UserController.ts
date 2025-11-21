import type { UserOutput } from "./DAL/User/UserOutput.js";
import { UserInput } from "./DAL/User/UserInput.ts";
import type { Request, Response } from "express";

import type { UserService } from "./UserService.js";

import type {Role} from "./Role.js";
import { encodeToken } from "./encodeToken.ts";
import { Credential } from "./DAL/User/Credential.ts";

export class UserController{
    private readonly _service: UserService;

    public constructor(service: UserService){
        this._service = service;
    }
    private mapper(json: any): UserInput{
        if(!json?.email || !json?.username || !json?.password || !json?.role || !json?.reputation) 
            throw new Error("data invalid");

        return new UserInput(
            json.email,
            json.username,
            json.password,
            json.role as Role,
            json.reputation
        );
    }
    private mapperCredential(json: any): Credential{
        if(!json?.email || !json?.password) 
            throw new Error("data invalid");

        return new Credential(
            json.email,            
            json.password,            
        );
    }

    async register(req: Request, res: Response) {        
        const user: UserOutput = await this._service.create(this.mapper(req.body));
        res.status(200).json({id: await encodeToken(user.id)});
    }

    async login(req: Request, res: Response) {        
        const user: UserOutput = await this._service.login(this.mapperCredential(req.body));
        res.status(200).json(user);
    }
}