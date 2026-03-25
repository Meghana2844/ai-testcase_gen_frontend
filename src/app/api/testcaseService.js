import api from "./axios";

// ✅ Generate + Save source code + test cases
export const createSourceCode = async (data) => {
  try {
    const response = await api.post("/source-code/", data);

    console.log("CREATE RESPONSE:", response.data); // 🔍 debug

    return response.data;
  } catch (error) {
    console.error("Error in createSourceCode:", error);
    console.log("ERROR DATA:", error.response?.data);
    throw error;
  }
};

// ✅ Get user history
export const getHistory = async () => {
  try {
    const response = await api.get("/source-code/");
    return response.data;
  } catch (error) {
    console.error("Error in getHistory:", error);
    throw error;
  }
};