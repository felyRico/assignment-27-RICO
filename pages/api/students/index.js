let students = [
  { id: '1', name: 'PEACOCK', nis: '12345', class: '10A', major: 'AK' },
  { id: '2', name: 'AHAB', nis: '12346', class: '10B', major: 'DKV' },
  { id: '3', name: 'MOBY DICK', nis: '12347', class: '10A', major: 'RPL' }
];

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      return res.status(200).json(students);
    }
    if (req.method === 'POST') {
      const newStudent = { id: Date.now().toString(), ...req.body };
      students.push(newStudent);
      return res.status(201).json(newStudent);
    }
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  } catch (error) {
    console.error('API error', error);
    res.status(500).json({ error: 'Server error' });
  }
}
