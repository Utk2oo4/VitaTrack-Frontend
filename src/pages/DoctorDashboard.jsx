import { useState } from "react";

export default function DoctorDashboard({ patients, onUpdatePatient }) {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [newMed, setNewMed] = useState({ name: "", dosage: "", time: "" });

  // For editing
  const [editingMedicationId, setEditingMedicationId] = useState(null);
  const [editedValues, setEditedValues] = useState({ name: "", dosage: "", time: "" });

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddMedication = (e) => {
    e.preventDefault();
    if (!newMed.name || !newMed.dosage || !newMed.time) return;

    const updatedPatient = {
      ...selectedPatient,
      medications: [
        ...selectedPatient.medications,
        { id: Date.now(), ...newMed, taken: false },
      ],
    };
    onUpdatePatient(updatedPatient);
    setSelectedPatient(updatedPatient);
    setNewMed({ name: "", dosage: "", time: "" });
  };

  const handleEditClick = (med) => {
    setEditingMedicationId(med.id);
    setEditedValues({ name: med.name, dosage: med.dosage, time: med.time });
  };

  const handleSaveMedication = () => {
    const updatedMeds = selectedPatient.medications.map((m) =>
      m.id === editingMedicationId ? { ...m, ...editedValues } : m
    );
    const updatedPatient = { ...selectedPatient, medications: updatedMeds };
    onUpdatePatient(updatedPatient);
    setSelectedPatient(updatedPatient);
    setEditingMedicationId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border rounded-md px-3 py-1 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* LEFT PANEL - PATIENT LIST */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold mb-3">Patient Overview</h2>
          <ul className="space-y-2">
            {filteredPatients.map((patient) => (
              <li
                key={patient.id}
                onClick={() => setSelectedPatient(patient)}
                className={`p-2 rounded cursor-pointer flex justify-between ${
                  selectedPatient?.id === patient.id
                    ? "bg-indigo-100"
                    : "hover:bg-gray-100"
                }`}
              >
                <span className="font-medium">{patient.name}</span>
                <span
                  className={`text-sm px-2 py-0.5 rounded-full ${
                    patient.adherence >= 80
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {patient.adherence}%
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT PANEL - STATS + MODAL */}
        <div className="md:col-span-2 space-y-6">
          {/* Stats Section */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-gray-500">Total Patients</p>
              <p className="text-2xl font-bold">{patients.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-gray-500">Average Adherence</p>
              <p className="text-2xl font-bold">
                {Math.round(
                  patients.reduce((sum, p) => sum + p.adherence, 0) / patients.length
                )}
                %
              </p>
            </div>
          </div>

          {/* Patient Detail Modal */}
          {selectedPatient && (
            <div className="bg-white rounded-lg shadow p-6 relative">
              <button
                onClick={() => setSelectedPatient(null)}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
              <h3 className="text-xl font-semibold mb-4">{selectedPatient.name}</h3>

              {/* Medications List */}
              <h4 className="font-medium mb-2">Medications</h4>
              <ul className="space-y-3 mb-4">
                {selectedPatient.medications.map((med) => (
                  <li key={med.id} className="flex justify-between items-center">
                    {editingMedicationId === med.id ? (
                      <div className="flex gap-2 flex-1">
                        <input
                          type="text"
                          value={editedValues.name}
                          onChange={(e) =>
                            setEditedValues({ ...editedValues, name: e.target.value })
                          }
                          className="border px-2 py-1 rounded w-1/3"
                        />
                        <input
                          type="text"
                          value={editedValues.dosage}
                          onChange={(e) =>
                            setEditedValues({ ...editedValues, dosage: e.target.value })
                          }
                          className="border px-2 py-1 rounded w-1/3"
                        />
                        <input
                          type="text"
                          value={editedValues.time}
                          onChange={(e) =>
                            setEditedValues({ ...editedValues, time: e.target.value })
                          }
                          className="border px-2 py-1 rounded w-1/3"
                        />
                        <button
                          onClick={handleSaveMedication}
                          className="text-green-600 font-medium ml-2"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <>
                        <div>
                          <p className="font-medium">{med.name}</p>
                          <p className="text-sm text-gray-500">
                            {med.dosage} – {med.time}
                          </p>
                        </div>
                        <button
                          onClick={() => handleEditClick(med)}
                          className="text-indigo-600 hover:underline"
                        >
                          Edit
                        </button>
                      </>
                    )}
                  </li>
                ))}
              </ul>

              {/* Add New Medication */}
              <form onSubmit={handleAddMedication} className="space-y-2">
                <input
                  type="text"
                  placeholder="Medication Name"
                  value={newMed.name}
                  onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                  className="border px-3 py-2 rounded w-full"
                />
                <input
                  type="text"
                  placeholder="Dosage"
                  value={newMed.dosage}
                  onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
                  className="border px-3 py-2 rounded w-full"
                />
                <input
                  type="text"
                  placeholder="Time (e.g., 8:00 AM)"
                  value={newMed.time}
                  onChange={(e) => setNewMed({ ...newMed, time: e.target.value })}
                  className="border px-3 py-2 rounded w-full"
                />
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded"
                >
                  Add Medication
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
