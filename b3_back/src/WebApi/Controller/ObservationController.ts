import { ObservationIntput } from "../../Core/Dto/Dal/Observation/ObservationInput.ts";
import type { ObservationOutput } from "../../Core/Dto/Dal/Observation/ObservationOutput.ts";
import type { Request, Response } from "express";
import type { IObservationController } from "../Interfaces/IObservationController.ts";
import type { IObservationService } from "../../Core/Interfaces/Observation/IObservationService.ts";
import {InvalideDataException} from "../../Domain/Exceptions/ExInvalideData.ts";
import { decodeToken } from "../Utils/decodeToken.ts"; 

export class ObservationController implements IObservationController{
    private readonly _service: IObservationService;

    public constructor(service: IObservationService){
        this._service = service;
    }
    private async mapper(json: any): Promise<ObservationIntput>{
        if(!json?.speciesId || !json?.authId || !json?.description) 
            throw new InvalideDataException("speciesId & author id & description");

        return new ObservationIntput(
            json.speciesId,
            json.description,
            await decodeToken(json.authId)
        );
    }

    async create(req: Request, res: Response) {        
        const species: ObservationOutput = await this._service.create(await this.mapper(req.body));
        res.status(200).json(species);
    }

    async getAll(req: Request, res: Response) {
        if(!req.params.id)
                throw new InvalideDataException("Id");
        
        const species: ObservationOutput[] = await this._service.getAll(req.params.id);
        res.status(200).json(species);
    }

    async getAllPending(req: Request, res: Response) {
        if(!req.params.id)
                throw new InvalideDataException("Id");
                
        const species: ObservationOutput[] = await this._service.getAllPending(req.params.id);
        res.status(200).json(species);
    }
    async getAllCancelled(req: Request, res: Response) {
        if(!req.params.id)
                throw new InvalideDataException("Id");

        const species: ObservationOutput[] = await this._service.getAllCancelled(req.params.id);
        res.status(200).json(species);
    }
    async validate(req: Request, res: Response) {
        if(!req.params.id)
                throw new InvalideDataException("Id");
        
        if(!req.body.id)
                throw new InvalideDataException("No Token");
        
        const idUser: string = await decodeToken(req.body.id);
        
        const species: ObservationOutput = await this._service.validate(req.params.id, idUser);
        res.status(200).json(species);
    }
}