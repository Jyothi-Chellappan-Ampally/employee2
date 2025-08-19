import React from 'react';
import Profile from './Profile';
import Experience from './Experience';

function App() {
  const employee = {
    name: "John Doe",
    designation: "Software Engineer",
    department: "IT",
    email: "john.doe@example.com"
  };

  const experiences = [
    { company: "ABC Corp", role: "Junior Developer", years: 2 },
    { company: "XYZ Ltd", role: "Software Engineer", years: 3 }
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Employee Details</h1>
      <Profile 
        name={employee.name} 
        designation={employee.designation} 
        department={employee.department} 
        email={employee.email} 
      />
      <Experience experiences={experiences} />
    </div>
  );
}

export default App;
