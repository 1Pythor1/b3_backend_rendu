import type { ObservationStatus } from "../../../../Domain/Enums/ObservationStatus.js";


export class ObservationOutput{
    public _id: string;
    public speciesId: string;
    public description: string;
    public statut: ObservationStatus;
    public validateBy: string | null;
    public validateAt: Date | null;
    public authorId: string;
    public createdAt: Date;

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
        this.speciesId = speciesId;
        this.description = description;
        this.statut = statut;
        this.validateBy = validateBy
        this.validateAt = validateAt;
        this.authorId = authId;        
        this.createdAt = createdAt;
    }

    
}