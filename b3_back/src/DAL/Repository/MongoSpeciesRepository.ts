import type { SpeciesInput } from "../../Core/Dto/Dal/Species/SpeciesInput.js";
import { SpeciesOutput } from "../../Core/Dto/Dal/Species/SpeciesOutput.ts";
import type { ISpeciesRepository } from "../../Core/Interfaces/Species/ISpeciesRepository.ts";
import SpeciesModel, { type ISpecies } from "../Models/SpeciesMongoSchemas.ts";
import {InvalideDataException} from "../../Domain/Exceptions/ExInvalideData.ts";

import { Types } from 'mongoose';

export class MongoSpeciesRepository implements ISpeciesRepository{
    private mapper(speciesDoc: ISpecies): SpeciesOutput{
        return new SpeciesOutput(
            speciesDoc.id,
            speciesDoc.authorId.toString(),
            speciesDoc.name,
            speciesDoc.createdAt
        );
    }

    public async create(species: SpeciesInput): Promise<SpeciesOutput>{
        const speciesDoc: ISpecies = await SpeciesModel.create(
            {
                name: species.name,
                authorId: new Types.ObjectId(species.authId)
            }
        ); 
        
        console.log(speciesDoc)
        return this.mapper(speciesDoc);
    }
    public async getAll(): Promise<SpeciesOutput[]>{
        return (await SpeciesModel
            .find()
            .exec())
            .map(speciesDoc => this.mapper(speciesDoc));
    }
  
    public async getById(id: string): Promise<SpeciesOutput>{        
        const speciesDoc: ISpecies | null = await (SpeciesModel
            .findById(id)
            .exec());

        if(speciesDoc == null) 
            throw new InvalideDataException("id");

        return this.mapper(speciesDoc) 
    }    
}