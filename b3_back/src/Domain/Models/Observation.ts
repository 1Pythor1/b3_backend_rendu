import type { ObservationStatus } from "../Enums/ObservationStatus.js";


export class Observation{
    private _id: string;
    private _speciesId: string;
    private _description: string;
    private _statut: ObservationStatus;
    private _validateBy: string | null;
    private _validateAt: Date | null;
    private _authorId: string;
    private _createdAt: Date;

    public constructor(
        id: string, 
        speciesId: string,
        description: string,
        statut: ObservationStatus,
        validateBy: string | null,
        validateAt: Date | null,
        authId: string,         
        createdAt: Date
    ){        
        this._id = id;
        this._speciesId = speciesId;
        this._description = description;
        this._statut = statut;
        this._validateBy = validateBy
        this._validateAt = validateAt;
        this._authorId = authId;        
        this._createdAt = createdAt;
    }

    public get id(){
        return this._id;
    }
    public get speciesId(){
        return this._speciesId;
    }
    public get description(){
        return this._description;
    }
    public get statut(){
        return this._statut;
    }
    public get validateBy(){
        return this._validateBy;
    }
    public get validateAt(){
        return this._validateAt;
    }    
    public get authorId(){
        return this._authorId;
    }
    public get createdAt(){
        return this._createdAt;
    }
}