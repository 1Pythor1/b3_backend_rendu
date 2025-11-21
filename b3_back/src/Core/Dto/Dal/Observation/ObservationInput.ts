import type { ObservationStatus } from "../../../../Domain/Enums/ObservationStatus.js";


export class ObservationIntput{    
    private _speciesId: string;
    private _description: string;        
    private _authorId: string;    

    public constructor(        
        speciesId: string,
        description: string,                
        authId: string,                 
    ){                        
        this._speciesId = speciesId;
        this._description = description;        
        this._authorId = authId;                
    }

    public get speciesId(){
        return this._speciesId;
    }
    public get description(){
        return this._description;
    }           
    public get authorId(){
        return this._authorId;
    }    
}