import StudentRow from "./StudentRow";

function StudentList({ students, totalCount, onEdit, onDelete }) {
  if (totalCount === 0) {
    return <p className="empty">No students yet. Add your first student using the form.</p>;
  }

  if (students.length === 0) {
    return <p className="empty">No student found with that name.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="student-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Phone</th>
            <th scope="col">Department</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <StudentRow key={student.id} student={student} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
