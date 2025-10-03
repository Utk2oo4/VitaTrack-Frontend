import { useState } from "react";

export default function PatientDashboard({ patient, onUpdatePatient }) {
  const [newNote, setNewNote] = useState("");

  const handleToggleTaken = (medicationId) => {
    const updatedMedications = patient.medications.map(m => 
      m.id === medicationId ? { ...m, taken: !m.taken } : m
    );
    const takenCount = updatedMedications.filter(m => m.taken).length;
    const adherence = Math.round((takenCount / updatedMedications.length) * 100);
    
    onUpdatePatient({ ...patient, medications: updatedMedications, adherence });
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (newNote.trim() === "") return;

    const updatedPatient = {
      ...patient,
      notes: [
        ...patient.notes,
        { id: Date.now(), text: newNote, date: new Date().toISOString().split('T')[0] },
      ],
    };
    onUpdatePatient(updatedPatient);
    setNewNote("");
  };

  if (!patient) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="px-4 py-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h1 className="text-2xl font-semibold text-gray-900">Welcome, {patient.name}</h1>
        </div>
      </header>
      <main className="py-6 sm:py-10">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Your Medications</h3>
                  <ul className="mt-5 divide-y divide-gray-200">
                    {patient.medications.map((med) => (
                      <li key={med.id} className="py-4 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{med.name} ({med.dosage})</p>
                          <p className="text-sm text-gray-500">{med.time}</p>
                        </div>
                        <button
                          onClick={() => handleToggleTaken(med.id)}
                          className={`ml-4 inline-flex items-center px-3 py-1.5 border border-transparent text-sm leading-4 font-medium rounded-md ${med.taken ? 'text-green-700 bg-green-100 hover:bg-green-200' : 'text-gray-700 bg-gray-100 hover:bg-gray-200'}`}>
                          {med.taken ? 'Taken' : 'Mark as Taken'}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Adherence</h3>
                  <div className="mt-5 flex items-center justify-center">
                    <div className="text-5xl font-bold text-indigo-600">{patient.adherence}%</div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Your Notes</h3>
                    <ul className="mt-4 space-y-3">
                        {patient.notes.map(note => (
                            <li key={note.id} className="p-3 bg-gray-50 rounded-md">
                                <p className="text-sm text-gray-800">{note.text}</p>
                                <p className="text-xs text-gray-500 mt-1">{note.date}</p>
                            </li>
                        ))}
                    </ul>
                    <form onSubmit={handleAddNote} className="mt-4">
                        <textarea
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            rows={3}
                            className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                            placeholder="Add a new note..."
                        />
                        <button type="submit" className="mt-2 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            Add Note
                        </button>
                    </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
