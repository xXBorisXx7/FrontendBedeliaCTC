import axios from "axios";

export const login = async (url, datos) => {
  try {
    const respuesta = await axios.post(url, datos, {
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true,
      timeout: 30000,
    });
    return respuesta.data;
  } catch (error) {
    throw error;
  }
};

