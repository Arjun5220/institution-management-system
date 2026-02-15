import axios from "./api";

// Get list of all faculties
export const getAllFaculties = async () => {
  try {
    const response = await axios.get("/admin/faculties/");
    return response.data;
  } catch (error) {
    console.error("Error fetching faculty list:", error);
    throw error;
  }
};

// Get list of all students
export const getAllStudents = async () => {
  try {
    const response = await axios.get("/admin/students/");
    return response.data;
  } catch (error) {
    console.error("Error fetching student list:", error);
    throw error;
  }
};

// Add a new faculty
export const addFaculty = async (facultyData) => {
  try {
    const response = await axios.post("/admin/faculties/", facultyData);
    return response.data;
  } catch (error) {
    console.error("Error adding faculty:", error);
    throw error;
  }
};

// Add a new student
export const addStudent = async (studentData) => {
  try {
    const response = await axios.post("/admin/students/", studentData);
    return response.data;
  } catch (error) {
    console.error("Error adding student:", error);
    throw error;
  }
};