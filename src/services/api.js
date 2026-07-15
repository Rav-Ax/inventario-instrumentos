import axios from "axios";

const BASE_URL = "https://open.er-api.com/v6/latest";

export async function obtenerTasasDeCambio(monedaBase = "CLP") {
  try {
    const respuesta = await axios.get(`${BASE_URL}/${monedaBase}`, {
      timeout: 6000,
    });

    if (respuesta.data?.result !== "success") {
      throw new Error("La API no devolvió un resultado válido");
    }

    return respuesta.data.rates;
  } catch (error) {
    if (error.response) {
      throw new Error(`Error del servidor (${error.response.status})`);
    } else if (error.request) {
      throw new Error("No hay respuesta del servidor. Revisa tu conexión.");
    } else {
      throw new Error(error.message);
    }
  }
}
