import axios from "axios";

/**
 * Obtiene el período académico activo de la institución.
 * @param {string} SIG - SIG de la institución
 * @returns {Promise<{ periodActive: object | null } | { error: string }>}
 */
export const getPeriod = async () => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/periods`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message;
    // Sin período activo: estado normal, no es un error de red o del servidor.
    if (error.response?.status === 400) {
      return { periodActive: null };
    }
    return {
      error: message ?? "Error al obtener el período académico",
    };
  }
};
