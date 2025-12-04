import axios from "axios";

// Crear una instancia de axios con la URL base del backend
const client = axios.create({
  baseURL: "http://localhost:3000/api",
});

// Función fetcher para usar con SWR (Stale-While-Revalidate)
// Realiza una petición GET y devuelve solo los datos de la respuesta
export const fetcher = (url) => client.get(url).then((res) => res.data);

export default client;
