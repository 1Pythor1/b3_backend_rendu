import mongoose from 'mongoose';

import type { IDbConnexion } from "../Core/Interfaces/IDbConnexion.js";

export default class MongoDbConnexion implements IDbConnexion{
    private _uri: string;
    private _options?: mongoose.ConnectOptions | undefined;    

    public constructor(uri: string, options: mongoose.ConnectOptions | undefined = undefined){
        this._uri = uri;
        this._options = options;     
    }

    public async connectDb(): Promise<void>{        
        const connexion: mongoose.Mongoose = await mongoose.connect(this._uri, this._options)

        console.log(`MongoDB connecté: ${connexion.connection.host}`)
    }
    public async closeDb(): Promise<void>{
        await mongoose.connection.close();

        console.log('connection db fermée');
    }
}