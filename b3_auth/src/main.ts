import dotenv from 'dotenv';
import express from 'express';
import MongoDbConnexion from './DbConnect/MongoDbConnexion.ts';
import { MongoUserRepository } from './DAL/MongoUserRepository.ts';
import { UserService } from './UserService.ts';
import { UserController } from './UserController.ts';
import getUserRouter from "./UserRouter.ts";

dotenv.config();

const app = express();
const PORT: number = process.env.PORT ? parseInt(process.env.PORT) : 3001;
const MONGO_URI: string = process.env.MONGODB_URI? process.env.MONGODB_URI : "";

const DbConnexion: MongoDbConnexion = new MongoDbConnexion(MONGO_URI);

const userRepository: MongoUserRepository = new MongoUserRepository();
const userService: UserService = new UserService(userRepository);
const userController: UserController = new UserController(userService);

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use('/api/auth', getUserRouter(userController));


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
