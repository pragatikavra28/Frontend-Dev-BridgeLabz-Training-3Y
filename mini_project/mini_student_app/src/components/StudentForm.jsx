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
