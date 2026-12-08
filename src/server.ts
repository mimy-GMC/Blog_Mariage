import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import routes from './routes/indexRoute';

const app = express();
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
    throw new Error('La variable d\'environnement MONGODB_URI est requise');
}

app.use(express.json());
app.use('/api', routes);

// 404 JSON pour toutes les routes inconnues
app.use((_req: Request, res: Response) => {
    res.status(404).json({ message: 'Route introuvable' });
});

// Error handler global — capture les erreurs non gérées
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Erreur non gérée:', err);
    res.status(500).json({ message: 'Erreur interne du serveur' });
});

mongoose.connect(mongoUri)
    .then(() => {
        console.log('Connexion à MongoDB établie');
        app.listen(port, () => {
            console.log(`Serveur démarré sur le port ${port}`);
        });
    })
    .catch((err) => {
        console.error('Erreur de connexion à MongoDB:', err);
    });