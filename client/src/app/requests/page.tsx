import { AlertCircle, Phone } from 'lucide-react';

export default function Requests() {
  const requests = [
    { id: 1, patient: "Baby Doe", hospital: "General Hospital", bloodType: "O-", urgency: "Critical", contact: "555-9999" },
    { id: 2, patient: "James Wilson", hospital: "St. Mary's", bloodType: "A+", urgency: "High", contact: "555-8888" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Urgent Blood Requests</h1>
        <button className="bg-red-600 text-white px-4 py-2 rounded shadow hover:bg-red-700">
          Post Request
        </button>
      </div>

      <div className="grid gap-6">
        {requests.map((req) => (
          <div key={req.id} className="bg-white border-l-8 border-red-600 rounded-lg shadow-sm p-6 flex justify-between items-center">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <span className="text-red-600 font-bold uppercase text-sm tracking-wide">{req.urgency} Urgency</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{req.bloodType} Needed</h3>
              <p className="text-gray-600 mt-1">Patient: {req.patient} at {req.hospital}</p>
            </div>
            
            <button className="flex items-center bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800">
              <Phone className="h-4 w-4 mr-2" />
              {req.contact}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}