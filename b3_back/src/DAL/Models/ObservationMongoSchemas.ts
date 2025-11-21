import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IObservation extends Document {    
    speciesId: Types.ObjectId;
    description: string;
    statut: number;
    validateBy: string | null;
    validateAt: Date | null;
    authorId: Types.ObjectId;
    createdAt: Date;
}

const ObservationSchema: Schema = new Schema(
    {        
        authorId: { type: Types.ObjectId, ref: "UserModel", required: true},
        
        speciesId: { type: Types.ObjectId, ref: "SpeciesModel", required: true },
        description: { type: String, required: true },
        statut: { type: Number, required: true },
        validateBy: { type: String },
        validateAt: { type: Date },                      
    },
    { 
        timestamps: true 
    }
);

export default mongoose.model<IObservation>('ObservationModel', ObservationSchema);