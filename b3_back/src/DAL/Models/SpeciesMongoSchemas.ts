import mongoose, { Document, Schema, Types } from 'mongoose';

export interface ISpecies extends Document {
    name: string;
    authorId: Types.ObjectId;
    createdAt: Date;

}

const SpeciesSchema: Schema = new Schema(
    {
        name: { type: String, required: true, unique: true},
        authorId: { type: Types.ObjectId, ref: "UserModel", required: true}
    },
    { 
        timestamps: true 
    }
);

export default mongoose.model<ISpecies>('SpeciesModel', SpeciesSchema);