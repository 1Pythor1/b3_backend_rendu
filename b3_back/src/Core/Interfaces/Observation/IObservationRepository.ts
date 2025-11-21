import type { ObservationIntput } from "../../Dto/Dal/Observation/ObservationInput.ts";
import type { ObservationOutput } from "../../Dto/Dal/Observation/ObservationOutput.ts";

export interface IObservationRepository{
    create(observation: ObservationIntput): Promise<ObservationOutput>;
    save(observation: ObservationOutput): Promise<ObservationOutput>;
    getLast(): Promise<ObservationOutput>;
    getById(id: string): Promise<ObservationOutput>;
    getAll(id: string): Promise<ObservationOutput[]>;
    getAllPending(id: string): Promise<ObservationOutput[]>;
    getAllCancelled(id: string): Promise<ObservationOutput[]>;    
}