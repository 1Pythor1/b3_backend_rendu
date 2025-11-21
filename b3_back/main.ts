import dotenv from 'dotenv';
import express from 'express';

import type { IDbConnexion } from './src/Core/Interfaces/IDbConnexion.ts';
import  MongoDbConnexion from './src/DAL/MongoDbConnexion.ts';

import getServiceRouter from './src/WebApi/Router/SpeciesRouter.ts'
import type { ISpeciesController } from './src/WebApi/Interfaces/ISpeciesController.ts';
import { SpeciesController } from './src/WebApi/Controller/SpeciesController.ts';
import type { ISpeciesService } from './src/Core/Interfaces/Species/ISpeciesService.ts';
import { SpeciesService } from './src/Core/Service/SpeciesService.ts';
import type { ISpeciesRepository } from './src/Core/Interfaces/Species/ISpeciesRepository.ts';
import { MongoSpeciesRepository } from './src/DAL/Repository/MongoSpeciesRepository.ts';

import getObservationRouter from './src/WebApi/Router/ObservationRouter.ts'
import type { IObservationController } from './src/WebApi/Interfaces/IObservationController.ts';
import { ObservationController } from './src/WebApi/Controller/ObservationController.ts';
import type { IObservationService } from './src/Core/Interfaces/Observation/IObservationService.ts';
import { ObservationService } from './src/Core/Service/ObservationService.ts';
import type { IObservationRepository } from './src/Core/Interfaces/Observation/IObservationRepository.ts';
import { MongoObservationRepository } from './src/DAL/Repository/MongoObservationRepository.ts';
import type { IUserRepository } from './src/Core/Interfaces/User/IUserRepository.js';
import { MongoUserRepository } from './src/DAL/Repository/MongoUserRepository.ts';




dotenv.config();

const app = express();
const PORT: number = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const MONGO_URI: string = process.env.MONGODB_URI? process.env.MONGODB_URI : "";

const DbConnexion: IDbConnexion = new MongoDbConnexion(MONGO_URI);

const userRepository: IUserRepository = new MongoUserRepository();

const speciesRepository: ISpeciesRepository = new MongoSpeciesRepository();
const speciesService: ISpeciesService = new SpeciesService(speciesRepository);
const speciesController: ISpeciesController = new SpeciesController(speciesService);

const observationsRepository: IObservationRepository = new MongoObservationRepository();
const observationsService: IObservationService = new ObservationService(observationsRepository, userRepository);
const observationsController: IObservationController = new ObservationController(observationsService);

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use('/api/species', getServiceRouter(speciesController));
app.use('/api', getObservationRouter(observationsController));

async function startServer() {
    try {
        await DbConnexion.connectDb();

        app.listen(PORT, () => {
            console.log(`Le serveur a bien démarré au port ${PORT}`);
        })
    } 
    catch (error) {
        console.error('Erreur au démarrage du serveur :', error);
        process.exit(1);
    }
}


startServer();
