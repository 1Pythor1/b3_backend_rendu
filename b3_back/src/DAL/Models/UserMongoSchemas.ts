import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    role: number;
    reputation: number;
    createdAt: Date;

}

const UserSchema: Schema = new Schema(
    {
        username: { type: String, required: true},
        email: { type: String, required: true, unique: true},
        password: { type: String, required: true},
        role: { type: Number, required: true},
        reputation: { type: Number, required: true},

    },
    { 
        timestamps: true 
    }
);

export default mongoose.model<IUser>('UserModel', UserSchema);