import express from 'express';
import { Router } from "express";
import type { UserController } from './UserController.js';


export default function getUserRouter(service: UserController): Router{
    const router: Router = express.Router();    

    router.post('/register', service.register.bind(service));
    
    router.post('/login', service.login.bind(service));    

    return router;
}
/*
garen: "eyJhbGciOiJSU0EtT0FFUC0yNTYiLCJlbmMiOiJBMjU2R0NNIn0.E90sy0h-es_iO7u1FuIaBeQNTDkp_5gzFBHUclKOgoz8dAUJW62UkNwV7jZQ0lcNlI0VmYkqbprgdHKWjwSkZtzW-CyNUvdIu1IWjx08hAS7eJNG1W5vtiAp7mY8BCqBfxm-drSlL7Elg2uhOHZifdiR7EFQAUG82nbhCqsppoRzQZJoEMTCySBjyaHYBiVJzdCgBQN-7jNl7gHYBOO-3QEvVk9t_ILnsBg6BrtcKcmJ68CcCQY_MGAAG2omAEUK0hrZKx_Kp4pp50C6f1lHzyoc_ldpQ3x9_tGbdcC5ACFXld0liPIFhucJU76bY-ILRfSslqKQUsYvCqtDi9wjDQ.95-iNAp0c3IFSS33.ICIJi-uxtKFkF1zeI1Pq118knSQaPx_w.Y2QBy7sjkajIjX9hguC-kg"
yasuo: "eyJhbGciOiJSU0EtT0FFUC0yNTYiLCJlbmMiOiJBMjU2R0NNIn0.VwDBBE-HbdgSqQMasDly5-UuILilvePDDzCQOAJKvJxDyUv01KRvh_i9hpkBRjqgccXLLP4qylQB3Ci9MeJVAnTkaW0hIN70KrkXSstFf9rgnIp956jOJdDmGf8irgFo9rIqWgEM2--EQUdC5zl1CpHF0iQfsWrCFzEfebryWwWel_dg5LPlUwQ8oF58vJYLOT7j1j7s5-bUViJE7jwe09Ju-nXI_PMBWW8hAtFShR_l1rAO2WEz1brENA4UNCcjsdX0YTN-iM7M2kPa4iHeze3HEx1JoMSWYzSQvwEOAuVEru-fjV-bEDz7BTB5N3wFIpQ-Ca3YnpUTcIJlns2KuA.qCiD4cUN3VKbJxih.JLL1H_WrDisK4bl8uEtd5VU3XLZOCIKH.Q2Oz-c9O_0w9e8iu_FenOw"

*/