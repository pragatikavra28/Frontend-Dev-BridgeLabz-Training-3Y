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
