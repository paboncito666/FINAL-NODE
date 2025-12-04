import { PrismaClient } from "@prisma/client";
import "dotenv/config";

// Inicializar el cliente de Prisma.
// Esta instancia gestionará la conexión a la base de datos.
// Se recomienda usar una única instancia en toda la aplicación.
const prisma = new PrismaClient();

export default prisma;
