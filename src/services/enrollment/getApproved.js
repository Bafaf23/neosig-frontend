import axios from "axios";

/**
 * Obtiene la lista de estudiantes que cumplen los requisitos mínimos para ser promovidos al año siguiente.
 * @param {number} id_period - ID del período académico activo.
 * @returns {object}
 */
export async function getApproved(id_period) {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/enrollments/?id_period=${id_period}`,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return response.data;
  } catch (error) {
    console.error(error);
    return { error: error.response.data.message };
  }
}
