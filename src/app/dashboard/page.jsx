export default function Dashboard() {
  // Dummy data (replace with real API later)
  const previousBids = [
    {
      id: "BID-001",
      project: "Smart City Surveillance System",
      amount: "₹4,20,00,000",
      date: "2025-01-12",
      status: "Won",
    },
    {
      id: "BID-002",
      project: "Highway Toll Automation",
      amount: "₹1,80,00,000",
      date: "2025-02-05",
      status: "Lost",
    },
    {
      id: "BID-003",
      project: "Railway IoT Sensor Network",
      amount: "₹3,10,00,000",
      date: "2025-02-22",
      status: "In Review",
    },
    {
      id: "BID-004",
      project: "Municipal Water Monitoring System",
      amount: "₹95,00,000",
      date: "2025-03-01",
      status: "Submitted",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Won":
        return "bg-green-100 text-green-700";
      case "Lost":
        return "bg-red-100 text-red-700";
      case "Submitted":
        return "bg-blue-100 text-blue-700";
      case "In Review":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">
        Dashboard
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-6 border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-700 mb-4">
          Previous Bids
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="text-left bg-slate-100 text-slate-700">
                <th className="p-3 font-semibold">Bid ID</th>
                <th className="p-3 font-semibold">Project</th>
                <th className="p-3 font-semibold">Amount</th>
                <th className="p-3 font-semibold">Date</th>
                <th className="p-3 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody>
              {previousBids.map((bid) => (
                <tr
                  key={bid.id}
                  className="border-b hover:bg-slate-50 transition"
                >
                  <td className="p-3 text-slate-800 font-medium">{bid.id}</td>
                  <td className="p-3 text-slate-700">{bid.project}</td>
                  <td className="p-3 text-slate-700">{bid.amount}</td>
                  <td className="p-3 text-slate-700">{bid.date}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        bid.status
                      )}`}
                    >
                      {bid.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
