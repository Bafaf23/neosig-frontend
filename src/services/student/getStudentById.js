import axios from "axios";

/**
 * Obtiene la información de un estudiante por su ID o número de matrícula.
 * @param {number} id_student - ID del estudiante.
 * @param {string} tuitionNumber - Número de matrícula.
 */

export async function getStudentByI(id_student, tuitionNumber) {
  try {
    let url;
    if (tuitionNumber) {
      url = `${process.env.NEXT_PUBLIC_API_URL}/students/${tuitionNumber}`;
    }

    if (id_student) {
      url = `${process.env.NEXT_PUBLIC_API_URL}/students/${id_student}`;
    }
    const response = await axios.get(url, {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
  }
}
