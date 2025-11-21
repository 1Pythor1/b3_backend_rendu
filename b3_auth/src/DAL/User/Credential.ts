export class Credential{
    private _login: string;
    private _password: string;

    public constructor(login: string, password: string){
        this._login =  login;
        this._password = password;
    }
    public get login(){
        return this._login;
    }
    public get password(){
        return this._password;
    }
}