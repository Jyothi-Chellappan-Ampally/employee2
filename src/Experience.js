import React from 'react';

function Experience({ experiences }) {
  return (
    <div style={styles.card}>
      <h2>Work Experience</h2>
      <ul>
        {experiences.map((exp, index) => (
          <li key={index}>
            <strong>{exp.company}</strong> - {exp.role} ({exp.years} years)
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "8px",
    backgroundColor: "#f1f1f1"
  }
};

export default Experience;
