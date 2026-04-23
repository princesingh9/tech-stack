import React, { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const studentsRef = collection(db, 'students');
    const unsubscribe = onSnapshot(
      studentsRef,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setStudents(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading students...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students found in the database.</p>
      </div>
    );
  }

  const headerKeys = ['id', 'name', 'studentname', 'fullname', 'course', 'major', 'grade', 'branch', 'createdat', 'userid', 'user_id', 'created_at'];

  const renderValue = (val) => {
    if (typeof val === 'object' && val !== null) {
      if (val.seconds) {
        return new Date(val.seconds * 1000).toLocaleDateString();
      }
      return JSON.stringify(val);
    }
    return String(val);
  };

  // Add total marks calculation
  const markFields = ['physics', 'chemistry', 'maths'];

  const processedStudents = students
    .map((student) => {
      let totalMarks = 0;
      let hasMarks = false;
      markFields.forEach((field) => {
        const key = Object.keys(student).find((k) => k.toLowerCase() === field);
        if (key && !isNaN(Number(student[key]))) {
          totalMarks += Number(student[key]);
          hasMarks = true;
        }
      });
      return { ...student, totalMarks: hasMarks ? totalMarks : null };
    })
    .sort((a, b) => {
      const nameA = (a.name || a.studentName || a.fullName || '').toLowerCase();
      const nameB = (b.name || b.studentName || b.fullName || '').toLowerCase();
      return nameA.localeCompare(nameB);
    });

  // Search/filter
  const filteredStudents = processedStudents.filter((student) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const name = (student.name || student.studentName || student.fullName || '').toLowerCase();
    const totalStr = student.totalMarks != null ? String(student.totalMarks) : '';
    return name.includes(q) || totalStr.includes(q);
  });

  const preferredOrder = ['studentid', 'physics', 'chemistry', 'maths'];

  const allKeys = Array.from(
    new Set(students.flatMap((s) => Object.keys(s)))
  ).filter((key) => !headerKeys.includes(key.toLowerCase()));

  const sortedKeys = [...allKeys].sort((a, b) => {
    const idxA = preferredOrder.indexOf(a.toLowerCase());
    const idxB = preferredOrder.indexOf(b.toLowerCase());
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return 0;
  });

  const formatKey = (key) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/_/g, ' ')
      .replace(/^./, (s) => s.toUpperCase())
      .trim();
  };

  return (
    <>
      <div className="search-bar-container">
        <div className="search-bar-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name or total marks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery('')}>
              ✕
            </button>
          )}
          <span className="search-count">
            {filteredStudents.length} of {processedStudents.length}
          </span>
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="no-results">
          <span className="no-results-icon">🔎</span>
          <p>No students match "<strong>{searchQuery}</strong>"</p>
        </div>
      ) : (
        <div className="table-container" style={{ animation: '0.6s ease-out fadeInUp' }}>
          <table className="student-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                {sortedKeys.map((key) => (
                  <th key={key}>{formatKey(key)}</th>
                ))}
                <th className="total-marks-header">Total Marks</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => {
                const name = student.name || student.studentName || student.fullName || 'Unknown';
                const initials = name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2);
                return (
                  <tr key={student.id} style={{ animationDelay: `${index * 0.05}s` }}>
                    <td className="row-number">{index + 1}</td>
                    <td className="name-cell">
                      <div className="avatar-sm">{initials}</div>
                      <span>{name}</span>
                    </td>
                    {sortedKeys.map((key) => (
                      <td key={key}>
                        {student[key] !== undefined ? renderValue(student[key]) : '—'}
                      </td>
                    ))}
                    <td className="total-marks-cell">
                      <span className="total-badge">
                        {student.totalMarks != null ? student.totalMarks : '—'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
