import React, { useEffect, useState } from "react";
import ReusableDataGrid from "../../components/DataGrid";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { getProjects, deleteProject } from "../../services/projectService";
import { toast } from "react-toastify";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({});

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await getProjects();
      setProjects(res.data.data || []);
    } catch {
      toast.error("Error fetching projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (code) => {
    await deleteProject(code);
    toast.success("Deleted");
    fetchProjects();
  };

  // FILTER LOGIC
  const filtered = projects.filter((p) => {
    return (
      (!filters.project_code ||
        p.project_code
          .toLowerCase()
          .includes(filters.project_code.toLowerCase())) &&
      (!filters.project_name ||
        p.project_name
          .toLowerCase()
          .includes(filters.project_name.toLowerCase()))
    );
  });

  const rows = filtered.map((p) => ({
    id: p.project_code,
    ...p,
  }));

  const columns = [
    { field: "project_code", headerName: "Code", flex: 1 },
    { field: "project_name", headerName: "Name", flex: 1 },
    {
      field: "actions",
      headerName: "Actions",
      renderCell: (params) => (
        <>
          <EditIcon onClick={() => alert("edit")} />
          <DeleteIcon
            onClick={() => handleDelete(params.row.project_code)}
          />
        </>
      ),
    },
  ];

  return (
    <ReusableDataGrid
      title="Projects"
      rows={rows}
      columns={columns}
      loading={loading}
      filtersConfig={[
        { field: "project_code", label: "Project Code" },
        { field: "project_name", label: "Project Name" },
      ]}
      onFilterChange={setFilters}
    />
  );
}

export default Projects;