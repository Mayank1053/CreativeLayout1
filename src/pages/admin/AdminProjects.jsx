/**
 * AdminProjects — list of all projects with Add/Delete actions.
 */
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getProjects, deleteProject } from "../../api";
import "./AdminProjects.css";

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = () => {
    setLoading(true);
    getProjects()
      .then((res) => {
        setProjects(res.data?.projects || res.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project? This cannot be undone.")) return;

    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => (p._id || p.id) !== id));
    } catch {
      alert("Failed to delete project.");
    }
  };

  return (
    <div className="admin-projects">
      <div className="admin-projects__header">
        <h2>Projects</h2>
        <Link to="/admin/projects/new" className="btn btn-primary">
          + Add Project
        </Link>
      </div>

      {loading ? (
        <p className="admin-projects__loading">Loading…</p>
      ) : projects.length === 0 ? (
        <div className="admin-projects__empty">
          <p>No projects yet. Add your first project to get started.</p>
        </div>
      ) : (
        <div className="admin-projects__table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Cover</th>
                <th>Title</th>
                <th>Category</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => {
                const pid = project._id || project.id;
                const cover = project.images?.[0];
                return (
                  <tr key={pid}>
                    <td>
                      {cover ? (
                        <img
                          src={cover}
                          alt={project.title}
                          className="admin-projects__thumb"
                        />
                      ) : (
                        <div className="admin-projects__no-img">—</div>
                      )}
                    </td>
                    <td className="admin-projects__title-cell">
                      {project.title}
                    </td>
                    <td>{project.category}</td>
                    <td>{project.location}</td>
                    <td>
                      <div className="admin-projects__actions">
                        <Link
                          to={`/admin/projects/edit/${pid}`}
                          className="btn-sm btn-sm--edit"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(pid)}
                          className="btn-sm btn-sm--delete"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
