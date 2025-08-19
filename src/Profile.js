import React from 'react';

function Profile({ name, designation, department, email }) {
  return (
    <div style={styles.card}>
      <h2>Employee Profile</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Designation:</strong> {designation}</p>
      <p><strong>Department:</strong> {department}</p>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px",
    backgroundColor: "#f9f9f9"
  }
};

export default Profile;

