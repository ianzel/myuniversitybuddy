function StudentProfileCard() {
  const student = {
    name: "Ianzel Morales",
    course: "BS Information Technology",
    yearLevel: "3rd Year",
    section: "IT-3B1",
    studentId: "2023-01096",
  }

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "600px",
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
        borderLeft: "8px solid #4f46e5",
        color: "#111827",
        textAlign: "left",
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: "20px" }}>Student Profile</h2>

      <div style={{ display: "grid", gap: "14px" }}>
        <p style={{ margin: 0 }}><strong>Name:</strong> {student.name}</p>
        <p style={{ margin: 0 }}><strong>Course:</strong> {student.course}</p>
        <p style={{ margin: 0 }}><strong>Year Level:</strong> {student.yearLevel}</p>
        <p style={{ margin: 0 }}><strong>Section:</strong> {student.section}</p>
        <p style={{ margin: 0 }}><strong>Student ID:</strong> {student.studentId}</p>
      </div>
    </div>
  )
}

export default StudentProfileCard