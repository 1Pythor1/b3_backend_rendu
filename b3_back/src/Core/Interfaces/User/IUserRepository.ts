import type { UserOutput } from "../../Dto/Dal/User/UserOutput.ts";

export interface IUserRepository{
    getById(id: string): Promise<UserOutput>;        
}