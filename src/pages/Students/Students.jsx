// src/pages/Students/Students.jsx 

import React from 'react';
import contentData from '../../data/content.json';
import './Students.scss';

const Students = () => {
  const { title, students } = contentData.studentsPage;
  return (
    <main className="page-content">
      <h1>{title}</h1>
      <div className="students-table-container container-card">
        <table className="students-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>{student.progress}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Students;