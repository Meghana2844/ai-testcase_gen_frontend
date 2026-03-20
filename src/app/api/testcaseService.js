import api from "./axios";

export const createSourceCode = async (data) => {
  try {
    const response = await api.post("/source-code/", data);
    return response.data;
  } catch (error) {
    console.error("Error in createSourceCode:", error);
    console.log("ERROR DATA:", error.response?.data);
    throw error;
  }
};