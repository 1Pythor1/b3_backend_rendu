import express from 'express';
import { Router } from "express";

import type { ISpeciesController } from '../Interfaces/ISpeciesController.js';

export default function setSpeciesRouter(service: ISpeciesController): Router{
    const router: Router = express.Router();    

    router.get('/',  service.getAll.bind(service));

    router.get('/:id', service.getById.bind(service));

    router.post('/', service.create.bind(service));
    return router;
}