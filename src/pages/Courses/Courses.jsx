// src/pages/Courses/Courses.jsx 

import React from 'react';
import contentData from '../../data/content.json';
import './Courses.scss';

const Courses = () => {
  const { title, courses } = contentData.coursesPage;

  return (
    <main className="page-content">
      <h1>{title}</h1>
      <div className="course-grid">
        {courses.map(course => (
          <div key={course.id} className="course-card container-card">
            <img src={course.image} alt={course.title} className="course-image" />
            <h3>{course.title}</h3>
            <p>{course.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Courses;