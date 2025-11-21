import { SpeciesInput } from "../../Core/Dto/Dal/Species/SpeciesInput.ts";
import type { SpeciesOutput } from "../Dto/Dal/SpeciesOutput.ts";
import type { Request, Response } from "express";
import type { ISpeciesController } from "../Interfaces/ISpeciesController.ts";
import type { ISpeciesService } from "../../Core/Interfaces/Species/ISpeciesService.js";
import {InvalideDataException} from "../../Domain/Exceptions/ExInvalideData.ts";
import { decodeToken } from "../Utils/decodeToken.ts";

export class SpeciesController implements ISpeciesController{
    private readonly _service: ISpeciesService;

    public constructor(service: ISpeciesService){
        this._service = service;
    }
    private async mapper(json: any): Promise<SpeciesInput>{
        if(!json?.name || !json?.authId) 
            throw new InvalideDataException("name & author id");

        return new SpeciesInput(
            json.name,
            await decodeToken(json.authId)
        );
    }

    async create(req: Request, res: Response) {
        const species: SpeciesOutput = await this._service.create(await this.mapper(req.body));
        res.status(200).json(species);
    }

    async getAll(req: Request, res: Response) {
        const species: SpeciesOutput[] = await this._service.getAll();
        res.status(200).json(species);
    }

    async getById(req: Request, res: Response) {
        if(!req.params.id)
            throw new InvalideDataException("Id");
        
        const species = await this._service.getById(req.params.id);

        res.status(200).json(species);
    }
}