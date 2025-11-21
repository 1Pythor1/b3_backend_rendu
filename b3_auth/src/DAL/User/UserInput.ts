import type {Role} from "../../Role.js";

export class UserInput{    
    public email: string;
    public username: string;
    public password: string;
    public role: Role;
    public reputation: number;    

    public constructor(email: string, username: string, password: string, role: Role, reputation: number){                
        this.email = email;
        this.username = username;
        this.password = password;
        this.role = role;
        this.reputation = reputation;        
    }        
}