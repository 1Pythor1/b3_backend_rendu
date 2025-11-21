import type { Request, Response } from "express";

export interface IObservationController {
    create(
        req: Request<any, any, { name: string; authorId: string }>, 
        res: Response
    ): Promise<void>;
    validate(
        req: Request<any, any, { name: string; authorId: string }>, 
        res: Response
    ): Promise<void>;
    getAll(
        req: Request<any, any, { name: string; authorId: string }>, 
        res: Response
    ): Promise<void>;
    getAllPending(
        req: Request<any, any, { name: string; authorId: string }>, 
        res: Response
    ): Promise<void>;
    getAllCancelled(
        req: Request<any, any, { name: string; authorId: string }>, 
        res: Response
    ): Promise<void>;
}