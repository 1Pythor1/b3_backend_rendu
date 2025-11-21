import type {Role} from "../../../../Domain/Enums/Role.js";

export class UserOutput{
    private _id: string;
    private _email: string;
    private _username: string;
    private _password: string;
    private _role: Role;
    private _reputation: number;
    private _createdAt: Date;

    public constructor(id: string, email: string, username: string, password: string, role: Role, reputation: number, createdAt: Date){        
        this._id = id;
        this._email = email;
        this._username = username;
        this._password = password;
        this._role = role;
        this._reputation = reputation;
        this._createdAt = createdAt;
    }

    public get id(){
        return this._id;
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
    public get createdAt(){
        return this._createdAt;
    }
}