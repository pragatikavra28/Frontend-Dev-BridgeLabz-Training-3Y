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
  const res = await fetch(${BASE_URL}/, {
    method: \"PUT\",
    headers: { \"Content-Type\": \"application/json\" },
    body: JSON.stringify(student)
  });
  return res.json();
}

export async function deleteStudent(id) {
  await fetch(${BASE_URL}/, { method: \"DELETE\" });
}
