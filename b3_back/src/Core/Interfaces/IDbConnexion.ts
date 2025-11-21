export interface IDbConnexion{
    connectDb(): Promise<void>;
    closeDb(): Promise<void>;
}