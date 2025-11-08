let students = [
  { id: '1', name: 'John Doe', nis: '12345', class: '10A', major: 'Science' },
  { id: '2', name: 'Jane Smith', nis: '12346', class: '10B', major: 'Math' },
  { id: '3', name: 'Bob Johnson', nis: '12347', class: '10A', major: 'History' }
];

export default async function handler(req, res) {
  const { id } = req.query;
  const studentIndex = students.findIndex(s => s.id === id);

  if (req.method === 'GET') {
    if (studentIndex === -1) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json(students[studentIndex]);
  }

  if (req.method === 'PUT') {
    if (studentIndex === -1) {
      return res.status(404).json({ error: 'Student not found' });
    }
    students[studentIndex] = { ...students[studentIndex], ...req.body };
    return res.status(200).json(students[studentIndex]);
  }

  if (req.method === 'DELETE') {
    if (studentIndex === -1) {
      return res.status(404).json({ error: 'Student not found' });
    }
    const deletedStudent = students.splice(studentIndex, 1)[0];
    return res.status(200).json(deletedStudent);
  }

  res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
