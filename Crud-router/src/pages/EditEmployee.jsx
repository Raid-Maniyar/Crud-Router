import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("Employees")) || [];
    const emp = data.find(e => e.id === Number(id));

    if (emp) {
      navigate("/add", {
        state: { editEmp: emp }
      });
    } else {
      navigate("/view");
    }
  }, [id, navigate]);

  return null; 
}

export default EditEmployee;
