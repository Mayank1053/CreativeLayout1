/**
 * AdminProjectForm — create or edit a project.
 * Supports multiple image uploads with live preview.
 */
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProject, createProject, updateProject } from "../../api";
import "./AdminProjectForm.css";

const CATEGORIES = ["Residential", "Commercial", "Interior", "Renovation"];

export default function AdminProjectForm() {
  const { id } = useParams(); // undefined for "new"
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    category: "Residential",
    direction: "",
    vastu: "",
  });
  const [existingImages, setExistingImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Load existing project data for editing
  useEffect(() => {
    if (!isEditing) return;

    getProject(id)
      .then((res) => {
        const p = res.data?.project || res.data;
        setForm({
          title: p.title || "",
          description: p.description || "",
          location: p.location || "",
          category: p.category || "Residential",
          direction: p.direction || "",
          vastu: p.vastu || "",
        });
        setExistingImages(p.images || []);
      })
      .catch(() => setError("Failed to load project."));
  }, [id, isEditing]);

  // Generate previews for new files
  useEffect(() => {
    const urls = newFiles.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [newFiles]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setNewFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, val]) => {
        formData.append(key, val);
      });
      newFiles.forEach((file) => {
        formData.append("images", file);
      });

      if (isEditing) {
        await updateProject(id, formData);
      } else {
        await createProject(formData);
      }

      navigate("/admin/projects");
    } catch {
      setError("Failed to save project. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-form-page">
      <div className="admin-form-page__header">
        <h2>{isEditing ? "Edit Project" : "New Project"}</h2>
        <button
          onClick={() => navigate("/admin/projects")}
          className="btn btn-ghost"
        >
          ← Back to Projects
        </button>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        {/* Title */}
        <div className="form-group">
          <label className="form-label" htmlFor="title">
            Project Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            className="form-input"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. The Horizon Residence"
            required
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label className="form-label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            className="form-textarea"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the project…"
            rows={5}
            required
          />
        </div>

        {/* Location + Category */}
        <div className="form-row-2">
          <div className="form-group">
            <label className="form-label" htmlFor="location">
              Location
            </label>
            <input
              id="location"
              name="location"
              type="text"
              className="form-input"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. New Delhi, India"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="category">
              Category
            </label>
            <select
              id="category"
              name="category"
              className="form-select"
              value={form.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Vastu / Direction */}
        <div className="form-row-2">
          <div className="form-group">
            <label className="form-label" htmlFor="direction">
              House Direction
            </label>
            <input
              id="direction"
              name="direction"
              type="text"
              className="form-input"
              value={form.direction}
              onChange={handleChange}
              placeholder="e.g. East-Facing"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="vastu">
              Vastu Details
            </label>
            <input
              id="vastu"
              name="vastu"
              type="text"
              className="form-input"
              value={form.vastu}
              onChange={handleChange}
              placeholder="e.g. Vastu-compliant layout"
            />
          </div>
        </div>

        {/* Images */}
        <div className="form-group">
          <label className="form-label">Project Images</label>

          {/* Existing images (editing mode) */}
          {existingImages.length > 0 && (
            <div className="admin-form__existing-images">
              <p className="admin-form__images-label">Current images:</p>
              <div className="admin-form__image-grid">
                {existingImages.map((img, idx) => (
                  <img key={idx} src={img} alt={`Existing ${idx + 1}`} />
                ))}
              </div>
            </div>
          )}

          {/* Upload new */}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="form-input admin-form__file-input"
          />

          {/* New file previews */}
          {previews.length > 0 && (
            <div className="admin-form__image-grid">
              {previews.map((url, idx) => (
                <img key={idx} src={url} alt={`Preview ${idx + 1}`} />
              ))}
            </div>
          )}
        </div>

        {/* Error */}
        {error && <p className="admin-form__error">{error}</p>}

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-primary admin-form__submit"
          disabled={submitting}
        >
          {submitting
            ? "Saving…"
            : isEditing
              ? "Update Project"
              : "Create Project"}
        </button>
      </form>
    </div>
  );
}
