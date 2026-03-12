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
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
        borderLeft: "8px solid #4f46e5",
      }}
    >
      <h2 style={{ marginTop: 0, color: "#111827" }}>Student Profile</h2>

      <div style={{ display: "grid", gap: "12px" }}>
        <p style={{ margin: 0, color: "#374151" }}>
          <strong>Name:</strong> {student.name}
        </p>
        <p style={{ margin: 0, color: "#374151" }}>
          <strong>Course:</strong> {student.course}
        </p>
        <p style={{ margin: 0, color: "#374151" }}>
          <strong>Year Level:</strong> {student.yearLevel}
        </p>
        <p style={{ margin: 0, color: "#374151" }}>
          <strong>Section:</strong> {student.section}
        </p>
        <p style={{ margin: 0, color: "#374151" }}>
          <strong>Student ID:</strong> {student.studentId}
        </p>
      </div>
    </div>
  )
}

export default StudentProfileCard