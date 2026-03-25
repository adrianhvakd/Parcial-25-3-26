import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Holiday } from '../models/Holiday.model.js';
import { Notificacion } from '../models/Notificacion.model.js';
const mongoUrl = process.env.MONGO_URL;
if (!mongoUrl) {
    throw new Error("La variable de entorno MONGO_URL no está definida");
}
export const AppDataSource = new DataSource({
    type: "mongodb",
    url: mongoUrl,
    synchronize: true,
    logging: true,
    entities: [Holiday, Notificacion],
    extra: {
        serverApi: {
            version: '1',
            strict: true,
            deprecationErrors: true,
        }
    }
});
//# sourceMappingURL=database.config.js.map