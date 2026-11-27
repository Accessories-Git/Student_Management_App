function StudentRow({ student, onEdit, onDelete }) {
  const { id, name, email, phone, department } = student;

  return (
    <tr>
      <td data-label="Name">{name}</td>
      <td data-label="Email">{email}</td>
      <td data-label="Phone">{phone}</td>
      <td data-label="Department">{department}</td>
      <td data-label="Actions" className="actions">
        <button type="button" className="btn btn--small btn--outline" onClick={() => onEdit(student)}>
          Edit
        </button>
        <button type="button" className="btn btn--small btn--danger" onClick={() => onDelete(id)}>
          Delete
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;
