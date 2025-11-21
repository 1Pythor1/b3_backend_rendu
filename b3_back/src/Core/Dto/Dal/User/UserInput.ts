import type {Role} from "../../../../Domain/Enums/Role.js";

export class UserInput{    
    private _email: string;
    private _username: string;
    private _password: string;
    private _role: Role;
    private _reputation: number;    

    public constructor(email: string, username: string, password: string, role: Role, reputation: number){                
        this._email = email;
        this._username = username;
        this._password = password;
        this._role = role;
        this._reputation = reputation;        
    }
    
    public get email(){
        return this._email;
    }
    public get username(){
        return this._username;
    }
    public get password(){
        return this._password;
    }
    public get role(){
        return this._role;
    }
    public get reputation(){
        return this._reputation;
    }    
}