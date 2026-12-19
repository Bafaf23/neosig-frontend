import axios from "axios";

/**
 * Función para crear una nueva institución.
 * @param {Object} school - Datos de la institución.
 * @returns {Object} - Datos de la respuesta del servidor
 */
export async function createSchool(school) {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/schools`,
      school,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    const schools = response.data;

    if (schools.error) {
      console.error("Error al crear la institución:", data.error);
      return { error: school.error };
    }
    return schools;
  } catch (error) {
    console.error("Error al crear la institución:", error);
    return { error: "Error al crear la institución: " + error.message };
  }
}
