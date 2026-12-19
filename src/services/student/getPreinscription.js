import axios from "axios";

/**
 * Obtiene la lista de estudiantes preinscritos para un período.
 * Garantiza retornar siempre un Array para evitar fallos de renderizado en la UI.
 *
 * @param {object} params
 * @param {string|number} params.id_period - ID del período escolar.
 * @returns {Promise<Array>} Lista de estudiantes preinscritos o [] si no hay datos o se produce un error.
 */
export const getPreinscription = async ({ id_period }) => {
  if (!id_period) return [];

  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/students/${id_period}/pre-inscription`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    const data = response?.data?.data ?? response?.data;

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn(
      "⚠️ [SIGACE Services]: No se encontraron preinscritos o la petición falló:",
      error.response?.data?.message || error.message,
    );

    // Retorno seguro para prevenir crash en componentes React
    return [];
  }
};
