import { useState } from "react";
import StudentForm from "./components/StudentForm";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [students, setStudents] = useLocalStorage("students", []);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  const handleSaveStudent = (studentData) => {
    if (editingStudent) {
      // Update the student that is being edited
      setStudents((current) =>
        current.map((student) => (student.id === editingStudent.id ? { ...student, ...studentData } : student))
      );
      setEditingStudent(null);
    } else {
      const newStudent = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, ...studentData };
      setStudents((current) => [...current, newStudent]);
    }
  };

  const handleDeleteStudent = (studentId) => {
    setStudents((current) => current.filter((student) => student.id !== studentId));
    if (editingStudent && editingStudent.id === studentId) {
      setEditingStudent(null);
    }
  };

  const visibleStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className="app">
      <header className="app__header">
        <div>
          <h1>Student Management</h1>
          <p>Add, search, edit and delete student records.</p>
        </div>
        <div className="total-badge" aria-live="polite">
          <strong>{students.length}</strong>
          <span>Total {students.length === 1 ? "student" : "students"}</span>
        </div>
      </header>

      <main className="app__layout">
        <StudentForm
          editingStudent={editingStudent}
          onSaveStudent={handleSaveStudent}
          onCancelEdit={() => setEditingStudent(null)}
        />

        <section className="panel" aria-labelledby="list-heading">
          <h2 id="list-heading">Student list</h2>
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <StudentList
            students={visibleStudents}
            totalCount={students.length}
            onEdit={setEditingStudent}
            onDelete={handleDeleteStudent}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
