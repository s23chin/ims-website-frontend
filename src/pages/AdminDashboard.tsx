import { useEffect, useState } from "react";

interface Enquiry {
  id: number;
  company: string;
  vessel: string;
  port: string;
  email: string;
  phone: string;
  status: string;
  created_at: string;
  eta?: string;
  supply?: string;
  notes?: string;
  message?: string;
  attachment_name?: string;
  attachment_path?: string;
}

interface Analytics {
  todayEnquiries: number;
  mostRequestedPort: string;
  mostRequestedPortCount: number;
  mostRequestedSupply: string;
  mostRequestedSupplyCount: number;
}

export default function AdminDashboard() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);

  const BACKEND_URL = "https://ims-backend-zlsi.onrender.com";

  const fetchEnquiries = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      const res = await fetch(`${BACKEND_URL}/api/admin/enquiries`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!data.success) {
        localStorage.removeItem("adminToken");
        window.location.href = "/admin/login";
        return;
      }

      setEnquiries(data.data || []);
    } catch (error) {
      console.error("Failed to fetch enquiries", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      const res = await fetch(`${BACKEND_URL}/api/admin/analytics`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setAnalytics(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch analytics", error);
    }
  };

  useEffect(() => {
    fetchEnquiries();
    fetchAnalytics();
  }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      const token = localStorage.getItem("adminToken");

      const res = await fetch(`${BACKEND_URL}/api/admin/enquiries/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.message || "Status update failed");
        return;
      }

      fetchEnquiries();
      fetchAnalytics();
    } catch (error) {
      console.error(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin/login";
  };

  const pendingCount = enquiries.filter((item) => item.status === "Pending").length;
  const completedCount = enquiries.filter((item) => item.status === "Completed").length;

  const filteredEnquiries = enquiries.filter((item) => {
    const text = `${item.company} ${item.vessel} ${item.port} ${item.email} ${item.phone} ${item.status} ${item.supply || ""} ${item.attachment_name || ""}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  const exportToCSV = () => {
    const headers = [
      "ID",
      "Company",
      "Vessel",
      "Port",
      "ETA",
      "Supply",
      "Email",
      "Phone",
      "Notes",
      "Attachment",
      "Status",
      "Created At",
    ];

    const rows = filteredEnquiries.map((item) => [
      item.id,
      item.company,
      item.vessel,
      item.port,
      item.eta || "",
      item.supply || "",
      item.email,
      item.phone,
      item.notes || item.message || "",
      item.attachment_name || "No attachment",
      item.status,
      item.created_at,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "inport-enquiries.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Admin Dashboard</h1>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">Total Enquiries</h3>
          <p className="text-3xl font-bold mt-2">{enquiries.length}</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">Pending</h3>
          <p className="text-3xl font-bold mt-2 text-yellow-400">
            {pendingCount}
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">Completed</h3>
          <p className="text-3xl font-bold mt-2 text-green-400">
            {completedCount}
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">Today</h3>
          <p className="text-3xl font-bold mt-2 text-cyan-400">
            {analytics?.todayEnquiries ?? 0}
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">Top Port</h3>
          <p className="text-xl font-bold mt-2">
            {analytics?.mostRequestedPort ?? "N/A"}
          </p>
          <p className="text-sm text-slate-400">
            {analytics?.mostRequestedPortCount ?? 0} requests
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400">Top Supply</h3>
          <p className="text-xl font-bold mt-2">
            {analytics?.mostRequestedSupply ?? "N/A"}
          </p>
          <p className="text-sm text-slate-400">
            {analytics?.mostRequestedSupplyCount ?? 0} requests
          </p>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-700">
          <h2 className="text-xl font-semibold">Supply Requests</h2>
        </div>

        <div className="p-4 border-b border-slate-700 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <input
            type="text"
            placeholder="Search by company, vessel, port, email, phone, attachment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 rounded-lg bg-slate-800 border border-slate-700 px-4 py-2 text-white outline-none"
          />

          <button
            onClick={exportToCSV}
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-4 py-2 rounded-lg"
          >
            Export CSV
          </button>
        </div>

        {loading ? (
          <div className="p-6">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-800">
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Company</th>
                  <th className="p-3 text-left">Vessel</th>
                  <th className="p-3 text-left">Port</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Phone</th>
                  <th className="p-3 text-left">Attachment</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredEnquiries.map((item) => (
                  <tr key={item.id} className="border-t border-slate-700">
                    <td className="p-3">{item.id}</td>
                    <td className="p-3">{item.company}</td>
                    <td className="p-3">{item.vessel}</td>
                    <td className="p-3">{item.port}</td>
                    <td className="p-3">{item.email}</td>
                    <td className="p-3">{item.phone}</td>

                    <td className="p-3">
                      {item.attachment_name && item.attachment_path ? (
                        <a
                          href={`${BACKEND_URL}/uploads/${item.attachment_path}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:text-cyan-300 underline"
                        >
                          Download
                        </a>
                      ) : (
                        <span className="text-slate-500">No file</span>
                      )}
                    </td>

                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          item.status === "Completed"
                            ? "bg-green-600"
                            : "bg-yellow-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedEnquiry(item)}
                          className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded"
                        >
                          View
                        </button>

                        {item.status !== "Completed" && (
                          <button
                            onClick={() => updateStatus(item.id, "Completed")}
                            className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded"
                          >
                            Complete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredEnquiries.length === 0 && (
                  <tr>
                    <td colSpan={9} className="p-6 text-center text-slate-400">
                      No enquiries found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedEnquiry && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Enquiry Details</h2>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-slate-400 hover:text-white text-3xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <p><strong>Company:</strong> {selectedEnquiry.company}</p>
              <p><strong>Vessel:</strong> {selectedEnquiry.vessel}</p>
              <p><strong>Port:</strong> {selectedEnquiry.port}</p>
              <p><strong>ETA:</strong> {selectedEnquiry.eta || "N/A"}</p>
              <p><strong>Supply:</strong> {selectedEnquiry.supply || "N/A"}</p>
              <p><strong>Email:</strong> {selectedEnquiry.email}</p>
              <p><strong>Phone:</strong> {selectedEnquiry.phone}</p>
              <p><strong>Status:</strong> {selectedEnquiry.status}</p>
              <p><strong>Date:</strong> {selectedEnquiry.created_at}</p>

              <p>
                <strong>Attachment:</strong>{" "}
                {selectedEnquiry.attachment_name && selectedEnquiry.attachment_path ? (
                  <a
                    href={`${BACKEND_URL}/uploads/${selectedEnquiry.attachment_path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 underline"
                  >
                    Download {selectedEnquiry.attachment_name}
                  </a>
                ) : (
                  "No attachment"
                )}
              </p>
            </div>

            <div className="mt-5">
              <h3 className="font-semibold mb-2">Notes / Message</h3>
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 text-slate-300">
                {selectedEnquiry.notes ||
                  selectedEnquiry.message ||
                  "No notes provided"}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2 rounded-lg font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}