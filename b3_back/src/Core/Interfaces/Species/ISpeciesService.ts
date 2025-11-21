import type { SpeciesOutput } from "../../Dto/Dal/SpeciesOutput.ts";
import type { SpeciesInput } from "../../Dto/Dal/Species/SpeciesInput.js";

export interface ISpeciesService {
    create(
        specie: SpeciesInput
    ): Promise<SpeciesOutput>;

    getAll(): Promise<SpeciesOutput[]>;

    getById(
        id: string
    ): Promise<SpeciesOutput>;
}