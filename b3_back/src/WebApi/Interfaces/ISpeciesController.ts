import type { Request, Response } from "express";

export interface ISpeciesController {
    create(
        req: Request<any, any, { name: string; authorId: string }>, 
        res: Response
    ): Promise<void>;

    getAll(
        req: Request<any, any, { name: string; authorId: string }>, 
        res: Response
    ): Promise<void>;

    getById(
        req: Request<any, any, { name: string; authorId: string }>, 
        res: Response
    ): Promise<void>;
}