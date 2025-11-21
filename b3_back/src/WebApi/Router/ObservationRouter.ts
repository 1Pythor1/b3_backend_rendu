import express from 'express';
import { Router } from "express";

import type { IObservationController } from '../Interfaces/IObservationController.js';

export default function setObservationRouter(service: IObservationController): Router{
    const router: Router = express.Router();    

    router.get('/species/:id/observations',  service.getAll.bind(service));

    router.get('/species/:id/observations/pending', service.getAllPending.bind(service));

    router.get('/species/:id/observations/cancelled', service.getAllCancelled.bind(service));

    router.post('/observations', service.create.bind(service));

    router.post('/observations/:id/validate', service.validate.bind(service));
    return router;
}