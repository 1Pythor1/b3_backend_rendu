import type { ObservationIntput } from "../../Core//Dto/Dal/Observation/ObservationInput.ts";
import { ObservationOutput } from "../../Core/Dto/Dal/Observation/ObservationOutput.ts";
import type { IObservationRepository } from "../../Core/Interfaces/Observation/IObservationRepository.ts";
import ObservationModel, { type IObservation } from "../Models/ObservationMongoSchemas.ts";
import { ObservationStatus } from "../../Domain/Enums/ObservationStatus.ts";
import {InvalideDataException} from "../../Domain/Exceptions/ExInvalideData.ts";

import { Types } from 'mongoose';

export class MongoObservationRepository implements IObservationRepository{
    private mapper(observationDoc: IObservation): ObservationOutput{
        return new ObservationOutput(
            observationDoc.id,
            observationDoc.speciesId.toString(),
            observationDoc.description,
            observationDoc.statut as ObservationStatus,
            observationDoc.validateBy,
            observationDoc.validateAt,
            observationDoc.authorId.toString(),
            observationDoc.createdAt
        );
    }
    public async save(observation: ObservationOutput): Promise<ObservationOutput>{  
        const updatedDoc = await ObservationModel.findByIdAndUpdate(
            new Types.ObjectId(observation._id),
            { 
                statut: observation.statut,
                description: observation.description,
                speciesId: observation.speciesId,
                authorId: observation.authorId,
                validateAt: observation.validateAt,
                validateBy: observation.validateBy
            },
            { new: true, runValidators: true }
        );

        if (!updatedDoc) 
            throw new Error("Document not found");

        return this.mapper(updatedDoc);
    }

    public async create(observation: ObservationIntput): Promise<ObservationOutput>{        
        const observationDoc: IObservation = await ObservationModel.create(
            {
                authorId: new Types.ObjectId(observation.authorId),
                speciesId: new Types.ObjectId(observation.speciesId),
                description: observation.description,
                statut: ObservationStatus.PENDING
            }                                                    
        ); 
        console.log(observationDoc)
        return this.mapper(observationDoc);
    }
    public async getLast(): Promise<ObservationOutput>{
        const observationDoc: IObservation | null = await (ObservationModel
                    .findOne()
                    .sort({ createdAt: -1 })                    
                    .exec());
        
        if(observationDoc == null) 
            throw new InvalideDataException("id");

        return this.mapper(observationDoc);
    }
    public async getById(id: string): Promise<ObservationOutput>{
        
        const observationDoc: IObservation | null = await (ObservationModel
                    .findById(id)
                    .exec());
        
        if(observationDoc == null) 
            throw new InvalideDataException("id");

        return this.mapper(observationDoc);
    }
    public async getAll(id: string): Promise<ObservationOutput[]>{
        console.log(id)
        return (await ObservationModel
            .find(
                {   
                    speciesId: new Types.ObjectId(id), 
                    statut: ObservationStatus.VALIDATED 
                })
            .exec())
            .map(obsDoc => this.mapper(obsDoc));
    }
    public async getAllPending(id: string): Promise<ObservationOutput[]>{
        return (await ObservationModel
            .find(
                {   
                    speciesId: new Types.ObjectId(id), 
                    statut: ObservationStatus.PENDING 
                })
            .exec())
            .map(obsDoc => this.mapper(obsDoc));
    }
    public async getAllCancelled(id: string): Promise<ObservationOutput[]>{
        return (await ObservationModel
            .find(
                {   
                    speciesId: new Types.ObjectId(id), 
                    statut: ObservationStatus.REJECTED 
                })
            .exec())
            .map(obsDoc => this.mapper(obsDoc));
    }
 
}