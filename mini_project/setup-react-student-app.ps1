# -------------- setup-react-student-app.ps1 --------------

# Variables
$projPath = "$PWD\mini_student_app"

# Remove existing folder if exists
if (Test-Path $projPath) {
    Write-Host "Deleting existing project folder..."
    Remove-Item -Recurse -Force $projPath
}

# Create React app
npx create-react-app mini_student_app

cd mini_student_app

# Remove default src folder
Remove-Item -Recurse -Force .\src

# Recreate src folder structure
mkdir src
mkdir src\components
mkdir src\services

# Create src/index.js
@"
import React from \"react\";
import ReactDOM from \"react-dom/client\";
import App from \"./App\";

const root = ReactDOM.createRoot(document.getElementById(\"root\"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
"@ | Out-File -Encoding utf8 src\index.js

# Create src/App.jsx
@"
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
"@ | Out-File -Encoding utf8 src\App.jsx

# Create src/components/StudentList.jsx
@"
import React from \"react\";

export default function StudentList({ students, onEdit, onDelete, onView }) {
  return (
    <div style={{ marginTop: \"20px\" }}>
      <h2>Student List</h2>
      <table border=\"1\" style={{ width: \"100%\", borderCollapse: \"collapse\" }}>
        <thead>
          <tr>
            <th>Name</th><th>Section</th><th>Marks</th><th>Grade</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.section}</td>
              <td>{s.marks}</td>
              <td>{s.grade}</td>
              <td>
                <button onClick={() => onEdit(s)}>Edit</button>
                <button onClick={() => onDelete(s.id)} style={{ marginLeft: \"5px\" }}>Delete</button>
                <button onClick={() => onView(s)} style={{ marginLeft: \"5px\" }}>View</button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan=\"5\" style={{ textAlign: \"center\" }}>No data</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
"@ | Out-File -Encoding utf8 src\components\StudentList.jsx

# Create src/components/StudentForm.jsx
@"
import React, { useState } from \"react\";

export default function StudentForm({ initialData, onSubmit, onCancel }) {
  const [name, setName] = useState(initialData?.name || \"\");
  const [section, setSection] = useState(initialData?.section || \"\");
  const [marks, setMarks] = useState(initialData?.marks || \"\");
  const [grade, setGrade] = useState(initialData?.grade || \"\");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, section, marks, grade });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: \"20px\" }}>
      <div><label>Name: </label><input value={name} onChange={(e) => setName(e.target.value)} required /></div>
      <div><label>Section: </label><input value={section} onChange={(e) => setSection(e.target.value)} required /></div>
      <div><label>Marks: </label><input type=\"number\" value={marks} onChange={(e) => setMarks(e.target.value)} required /></div>
      <div><label>Grade: </label><input value={grade} onChange={(e) => setGrade(e.target.value)} required /></div>
      <button type=\"submit\" style={{ marginTop: \"10px\" }}>Save</button>
      <button type=\"button\" onClick={onCancel} style={{ marginLeft: \"10px\" }}>Cancel</button>
    </form>
  );
}
"@ | Out-File -Encoding utf8 src\components\StudentForm.jsx

# Create src/components/StudentDetails.jsx
@"
import React from \"react\";

export default function StudentDetails({ student, onBack }) {
  return (
    <div style={{ marginTop: \"20px\" }}>
      <h2>Student Details</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Section:</strong> {student.section}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
      <p><strong>Grade:</strong> {student.grade}</p>
      <button onClick={onBack}>Back</button>
    </div>
  );
}
"@ | Out-File -Encoding utf8 src\components\StudentDetails.jsx

# Create src/services/studentService.js
@"
const BASE_URL = \"http://localhost:3000/students\";

export async function getStudents() {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function addStudent(student) {
  const res = await fetch(BASE_URL, {
    method: \"POST\",
    headers: { \"Content-Type\": \"application/json\" },
    body: JSON.stringify(student)
  });
  return res.json();
}

export async function updateStudent(id, student) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: \"PUT\",
    headers: { \"Content-Type\": \"application/json\" },
    body: JSON.stringify(student)
  });
  return res.json();
}

export async function deleteStudent(id) {
  await fetch(`${BASE_URL}/${id}`, { method: \"DELETE\" });
}
"@ | Out-File -Encoding utf8 src\services\studentService.js

# Create db.json at project root
@"
{
  \"students\": []
}
"@ | Out-File -Encoding utf8 db.json

Write-Host "✅ Project setup complete!"
Write-Host "To run:"
Write-Host "  cd $projPath"
Write-Host "  npx json-server --watch db.json --port 3000"
Write-Host "  npm start"
# -------------- end of script --------------
