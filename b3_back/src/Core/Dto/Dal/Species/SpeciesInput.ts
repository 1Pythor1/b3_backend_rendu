export class SpeciesInput{
    private _name: string;
    private _authId: string;

    public constructor(name: string, authId: string){
        this._name = name;
        this._authId = authId;
    }

    public get name(){
        return this._name;
    }
    public get authId(){
        return this._authId;
    }
}