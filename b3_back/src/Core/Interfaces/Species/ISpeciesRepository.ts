import type { SpeciesInput } from "../../Dto/Dal/Species/SpeciesInput.js";
import { SpeciesOutput } from "../../Dto/Dal/SpeciesOutput.js";

export interface ISpeciesRepository{
    create(species: SpeciesInput): Promise<SpeciesOutput>;
    getAll(): Promise<SpeciesOutput[]>;
    getById(id: string): Promise<SpeciesOutput>;
}