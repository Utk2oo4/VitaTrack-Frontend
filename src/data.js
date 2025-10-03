export const patients = [
  {
    id: 1,
    name: "John Doe",
    medications: [
      {
        id: 1,
        name: "Lisinopril",
        dosage: "10mg",
        time: "8:00 AM",
        taken: false,
      },
      {
        id: 2,
        name: "Metformin",
        dosage: "500mg",
        time: "8:00 PM",
        taken: true,
      },
    ],
    adherence: 50,
    notes: [
      { id: 1, text: "Feeling a bit dizzy today.", date: "2024-09-15" },
    ],
  },
  {
    id: 2,
    name: "Jane Smith",
    medications: [
      {
        id: 1,
        name: "Amlodipine",
        dosage: "5mg",
        time: "9:00 AM",
        taken: true,
      },
    ],
    adherence: 100,
    notes: [],
  },
];
