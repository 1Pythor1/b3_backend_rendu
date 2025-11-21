import type { ISpeciesRepository } from "../Interfaces/Species/ISpeciesRepository.ts";
import { SpeciesInput } from "../Dto/Dal/Species/SpeciesInput.ts";
import type { SpeciesOutput } from "../Dto/Dal/Species/SpeciesOutput.ts";
import type { ISpeciesService } from "../Interfaces/Species/ISpeciesService.ts";

export class SpeciesService implements ISpeciesService{
    private readonly _repo: ISpeciesRepository;

    public constructor(repo: ISpeciesRepository){
        this._repo = repo;
    } 

    async create(specie: SpeciesInput): Promise<SpeciesOutput> {
        return await this._repo.create(specie);       
    }

    async getAll(): Promise<SpeciesOutput[]> {
        return await this._repo.getAll();       
    }

    async getById(id: string): Promise<SpeciesOutput> {        
        return await this._repo.getById(id);
    }
}