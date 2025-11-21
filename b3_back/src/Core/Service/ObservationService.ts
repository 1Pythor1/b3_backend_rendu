import type { IObservationRepository } from "../Interfaces/Observation/IObservationRepository.ts";
import { ObservationIntput } from "../Dto/Dal/Observation/ObservationInput.ts";
import type { ObservationOutput } from "../Dto/Dal/Observation/ObservationOutput.ts";
import type { IObservationService } from "../Interfaces/Observation/IObservationService.ts";
import { ObservationStatus } from "../../Domain/Enums/ObservationStatus.ts";
import type { UserOutput } from "../Dto/Dal/User/UserOutput.js";
import type { IUserRepository } from "../Interfaces/User/IUserRepository.js";
import { Role } from "../../Domain/Enums/Role.ts";


export class ObservationService implements IObservationService{
    private readonly _repoObs: IObservationRepository;
    private readonly _repoUser: IUserRepository;    

    public constructor(repoObs: IObservationRepository, repoUser: IUserRepository){
        this._repoObs = repoObs;
        this._repoUser = repoUser;        
    } 

    public async create(observation: ObservationIntput): Promise<ObservationOutput> {
        let last: ObservationOutput;
        try{
            last = await this.getLast();
        }catch{            
            return await this._repoObs.create(observation); 
        }
                
        if(last.createdAt.getTime() + 5 * 1000 > Date.now())

            throw new Error("A previous observation was published to recently");                        

        return await this._repoObs.create(observation);       
    }

    private async getLast(): Promise<ObservationOutput> {
        return await this._repoObs.getLast();       
    }
    public async getAll(id: string): Promise<ObservationOutput[]> {
        return await this._repoObs.getAll(id);       
    }
    public async getAllPending(id: string): Promise<ObservationOutput[]> {
        return await this._repoObs.getAllPending(id);       
    }   
    public async getAllCancelled(id: string): Promise<ObservationOutput[]> {
        return await this._repoObs.getAllCancelled(id);       
    }
    public async validate(idObs: string, idUser: string): Promise<ObservationOutput> {
        const user: UserOutput = await this._repoUser.getById(idUser);
        if(user.role == Role.USER)
            throw new Error("Unauthorize");

        const obs: ObservationOutput = await this._repoObs.getById(idObs);

        if(user.id == obs.authorId)
            throw new Error("You cannot valid your own observation");

        obs.statut = ObservationStatus.VALIDATED;

        return await this._repoObs.save(obs);
    }
       
}