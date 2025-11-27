import React, { useState } from \"react\";
import StudentList from \"./components/StudentList\";
import StudentForm from \"./components/StudentForm\";
import StudentDetails from \"./components/StudentDetails\";
import studentService from \"./services/studentService\";

export default function App() {
  const [students, setStudents] = useState([]);
  const [mode, setMode] = useState(\"list\"); // list | add | edit | details
  const [currentStudent, setCurrentStudent] = useState(null);

  const loadStudents = async () => {
    const data = await studentService.getStudents();
    setStudents(data);
  };

  const handleAdd = async (student) => {
    await studentService.addStudent(student);
    alert(\"Student added!\");
    setMode(\"list\");
  };

  const handleEdit = async (student) => {
    await studentService.updateStudent(currentStudent.id, student);
    alert(\"Student updated!\");
    setMode(\"list\");
  };

  const handleDelete = async (id) => {
    await studentService.deleteStudent(id);
    alert(\"Student deleted!\");
    setMode(\"list\");
  };

  return (
    <div style={{ padding: \"20px\" }}>
      <h1>Student Result App</h1>

      {mode === \"list\" && (
        <>
          <button onClick={loadStudents}>Load Students</button>
          <button onClick={() => setMode(\"add\")} style={{ marginLeft: \"10px\" }}>
            Add Student
          </button>
          <StudentList
            students={students}
            onEdit={(s) => { setCurrentStudent(s); setMode(\"edit\"); }}
            onDelete={handleDelete}
            onView={(s) => { setCurrentStudent(s); setMode(\"details\"); }}
          />
        </>
      )}

      {(mode === \"add\" || mode === \"edit\") && (
        <StudentForm
          initialData={mode === \"edit\" ? currentStudent : null}
          onSubmit={mode === \"edit\" ? handleEdit : handleAdd}
          onCancel={() => setMode(\"list\")}
        />
      )}

      {mode === \"details\" && (
        <StudentDetails student={currentStudent} onBack={() => setMode(\"list\")} />
      )}
    </div>
  );
}
