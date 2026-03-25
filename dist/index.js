import "reflect-metadata";
import express from 'express';
import holidays from './routes/holiday.router.js';
import { AppDataSource } from './config/database.config.js';
import path from "node:path";
import { fileURLToPath } from 'url';
import methodOverride from 'method-override';
import expressLayouts from 'express-ejs-layouts';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { Server } from 'socket.io';
import { createServer } from 'node:http';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = 3000;
const server = createServer(app);
const io = new Server(server);
io.on('connection', (socket) => {
    console.log('un usuario se conectó');
});
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'HOLIDAYS API',
            version: '1.0.0',
            description: 'Documentación de la API de Gestión de Días Festivos',
        },
        servers: [{ url: `http://localhost:${PORT}` }],
        components: {
            schemas: {
                Holiday: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        name: { type: 'string' },
                        date: { type: 'date' },
                        description: { type: 'string' },
                        isOfficial: { type: 'boolean' },
                    },
                },
            }
        }
    },
    apis: [
        path.join(__dirname, 'routes/*.js'),
        path.join(process.cwd(), 'src/routes/*.ts'),
    ],
};
const swaggerSpecs = swaggerJsdoc(swaggerOptions);
AppDataSource.initialize()
    .then(() => console.log("Conexion correcta"))
    .catch((e) => console.log("Fallo la conexion: " + e));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layouts/main');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));
app.use(methodOverride('_method'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.get("/", (req, res) => {
    res.send("API funcionando. Documentación en /api-docs");
});
app.use((req, res, next) => {
    req.io = io;
    next();
});
app.use('/holidays', holidays);
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Documentación disponible en http://localhost:${PORT}/api-docs`);
});
//# sourceMappingURL=index.js.map