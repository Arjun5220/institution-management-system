import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import {
  Container,
  Table,
  Button,
  Spinner,
  Alert,
  Card,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const FacultyList = () => {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFaculties = async () => {
      try {
        const res = await axiosInstance.get("admin/faculties/");
        setFaculties(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load faculties.");
      } finally {
        setLoading(false);
      }
    };

    fetchFaculties();
  }, []);

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" />
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-sm rounded-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Faculty List</h3>
          <Button
            variant="primary"
            onClick={() => navigate("/admin/add-faculty")}
          >
            + Add Faculty
          </Button>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Username</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
            {faculties.map((faculty, index) => (
              <tr key={faculty.id}>
                <td>{index + 1}</td>
                <td>{faculty.user.username}</td>
                <td>
                  {faculty.user.first_name} {faculty.user.last_name}
                </td>
                <td>{faculty.user.email}</td>
                <td>{faculty.department}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
};

export default FacultyList;