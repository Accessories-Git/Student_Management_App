import { useEffect, useState } from "react";

const emptyForm = { name: "", email: "", phone: "", department: "" };
const departmentSuggestions = ["Computer Science", "Electrical Engineering", "Business Administration", "English", "Civil Engineering"];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Student name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^\+?[0-9\s-]{7,15}$/.test(values.phone.trim())) {
    errors.phone = "Enter a valid phone number (7-15 digits).";
  }
  if (!values.department.trim()) errors.department = "Department is required.";
  return errors;
}

function StudentForm({ editingStudent, onSaveStudent, onCancelEdit }) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // Fill the form when "Edit" is clicked, clear it when editing ends
  useEffect(() => {
    if (editingStudent) {
      const { name, email, phone, department } = editingStudent;
      setFormData({ name, email, phone, department });
    } else {
      setFormData(emptyForm);
    }
    setErrors({});
  }, [editingStudent]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onSaveStudent({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      department: formData.department.trim(),
    });
    setFormData(emptyForm);
  };

  const isEditing = Boolean(editingStudent);

  return (
    <section className="panel" aria-labelledby="form-heading">
      <h2 id="form-heading">{isEditing ? "Edit student" : "Add new student"}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Student Name</label>
          <input id="name" name="name" type="text" placeholder="e.g. name" value={formData.name} onChange={handleChange} />
          {errors.name && <p className="field__error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} />
          {errors.email && <p className="field__error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="phone">Phone Number</label>
          <input id="phone" name="phone" type="tel" placeholder="e.g. 01712345678" value={formData.phone} onChange={handleChange} />
          {errors.phone && <p className="field__error">{errors.phone}</p>}
        </div>

        <div className="field">
          <label htmlFor="department">Department</label>
          <input
            id="department"
            name="department"
            type="text"
            list="department-options"
            placeholder="e.g. department"
            value={formData.department}
            onChange={handleChange}
          />
          <datalist id="department-options">
            {departmentSuggestions.map((department) => (
              <option key={department} value={department} />
            ))}
          </datalist>
          {errors.department && <p className="field__error">{errors.department}</p>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn--primary">
            {isEditing ? "Update Student" : "Add Student"}
          </button>
          {isEditing && (
            <button type="button" className="btn btn--outline" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
