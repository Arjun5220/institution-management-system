import axios from "./api";

// Get the list of students assigned to the logged-in faculty
export const getMyStudents = async () => {
  try {
    const response = await axios.get("/faculty/my-students/");
    return response.data;
  } catch (error) {
    console.error("Error fetching assigned students:", error);
    throw error;
  }
};

// Submit or update marks for a student
export const submitStudentProgress = async (studentId, data) => {
  try {
    const response = await axios.post(
      `/faculty/student/${studentId}/progress/`,
      data
    );
    return response.data;
  } catch (error) {
    console.error(
      `Error submitting progress for student ID ${studentId}:`,
      error
    );
    throw error;
  }
};

// Get detailed progress of a particular student (for viewing/editing)
export const getStudentProgress = async (studentId) => {
  try {
    const response = await axios.get(`/faculty/student/${studentId}/progress/`);
    return response.data;
  } catch (error) {
    console.error(
      `Error fetching progress for student ID ${studentId}:`,
      error
    );
    throw error;
  }
};