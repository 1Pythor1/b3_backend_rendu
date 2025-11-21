import type { ObservationOutput } from "../../Dto/Dal/Observation/ObservationOutput.ts";
import type { ObservationIntput } from "../../Dto/Dal/Observation/ObservationInput.ts";

export interface IObservationService {
    create(
        specie: ObservationIntput
    ): Promise<ObservationOutput>;
    validate(idObs: string, idUser: string): Promise<ObservationOutput>;
    getAll(id: string): Promise<ObservationOutput[]>;
    getAllPending(id: string): Promise<ObservationOutput[]>;
    getAllCancelled(id: string): Promise<ObservationOutput[]>;
}