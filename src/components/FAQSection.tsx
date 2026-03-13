function FAQSection() {
  const faqs = [
    {
      question: "How do I view my class schedule?",
      answer:
        "You can view your class schedule from the dashboard or schedule section of the app.",
    },
    {
      question: "Where can I contact support?",
      answer:
        "You can use the help or contact page in the app for support details.",
    },
    {
      question: "How do I check campus announcements?",
      answer:
        "Campus announcements will appear in the announcements section of the app.",
    },
  ]

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "600px",
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
        borderLeft: "8px solid #10b981",
        color: "#111827",
        textAlign: "left",
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: "20px" }}>
        Frequently Asked Questions
      </h2>

      <div style={{ display: "grid", gap: "18px" }}>
        {faqs.map((faq, index) => (
          <div
            key={index}
            style={{
              paddingBottom: "14px",
              borderBottom:
                index !== faqs.length - 1 ? "1px solid #e5e7eb" : "none",
            }}
          >
            <p style={{ margin: "0 0 8px 0", fontWeight: "bold" }}>
              Q: {faq.question}
            </p>
            <p style={{ margin: 0, lineHeight: "1.6", color: "#4b5563" }}>
              A: {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FAQSection