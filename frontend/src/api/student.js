import axios from "./api";

// Get the logged-in student's progress
export const getMyProgress = async () => {
  try {
    const response = await axios.get("/student/my-progress/");
    return response.data;
  } catch (error) {
    console.error("Error fetching student progress:", error);
    throw error;
  }
};