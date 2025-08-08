// ExamPermitGenerator.jsx
import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import QRCode from 'qrcode';

export default function ExamPermitGenerator() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    const dummy = [
      { id: 1, name: 'Mutabaruka Byron', regNo: '24707', paid: true },
      { id: 2, name: 'John Bizimana', regNo: 'AUCA2023002', paid: false },
      { id: 3, name: 'Claire Uwase', regNo: 'PAID123', paid: true },
    ];
    setStudents(dummy);
  }, []);

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const generatePDF = async () => {
    const doc = new jsPDF();
    let y = 10;

    for (let i = 0; i < selected.length; i++) {
      const student = students.find((s) => s.id === selected[i]);
      if (!student) continue;

      doc.text(`Name: ${student.name}`, 10, y);
      doc.text(`Reg No: ${student.regNo}`, 10, y + 10);

      const qrPayload = JSON.stringify({
        studentId: student.regNo,
        timestamp: Date.now(),
      });

      const qrImage = await QRCode.toDataURL(qrPayload);
      doc.addImage(qrImage, 'PNG', 10, y + 20, 30, 30);

      y += 70;
      if (i < selected.length - 1) doc.addPage();
    }

    doc.save('exam-permits.pdf');
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">🎓 Generate Exam Permits</h2>

      <ul className="mb-4">
        {students.map((student) => (
          <li key={student.id} className="mb-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                disabled={!student.paid}
                checked={selected.includes(student.id)}
                onChange={() => toggleSelect(student.id)}
                className="mr-2"
              />
              <span>
                {student.name} ({student.regNo}){' '}
                {!student.paid && <span className="text-red-500">(Unpaid)</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <button
        onClick={generatePDF}
        disabled={selected.length === 0}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        Generate Exam Permits
      </button>
    </div>
  );
}
