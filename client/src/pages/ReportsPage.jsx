import React, { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // important: use default import as "autoTable"

const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchReports = async () => {
    setLoading(true);
    setError("");

    
    try {
      const response = await fetch("http://localhost:8080/crud/api/reports");
      if (!response.ok) throw new Error(`Error: ${response.status}`);
      const text = await response.text();
      const data = text ? JSON.parse(text) : { reports: [] };
      if (data.success) setReports(data.reports || []);
      else setError("Failed to fetch reports from server.");
    } catch (err) {
      console.error(err);
      setError("Failed to fetch reports. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const filteredReports = reports.filter(
    (r) =>
      r.username.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase())
  );

  // Export CSV
  const exportCSV = () => {
    if (reports.length === 0) return;
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["Email,Username,Status"]
        .concat(reports.map((r) => `${r.email},${r.username},${r.status}`))
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "reports.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export PDF
  const exportPDF = () => {
    if (reports.length === 0) return;

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("User Reports", 14, 15);

    const tableColumn = ["Email", "Username", "Status"];
    const tableRows = reports.map((r) => [r.email, r.username, r.status]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 25,
      theme: "grid",
      headStyles: { fillColor: [41, 128, 185], textColor: 255 },
      styles: { fontSize: 12 },
    });

    doc.save("reports.pdf");
  };

  if (loading) return <p className="text-center mt-10">Loading reports...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;
  if (reports.length === 0)
    return <p className="text-center mt-10">No reports found.</p>;


  

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Recruiter Report</h1>

      <div className="flex flex-wrap gap-4 mb-6 justify-center">
        <input
          type="text"
          placeholder="Search by username or email"
          className="border px-4 py-2 rounded-full w-64 focus:ring-2 focus:ring-blue-400 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}/>

        <button
          onClick={fetchReports}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full transition cursor-pointer">Refresh</button>

        <button
          onClick={exportCSV}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full transition cursor-pointer">Export CSV</button>

        <button
          onClick={exportPDF}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition cursor-pointer">Export PDF</button>
      </div>

      <div className="overflow-x-auto">

         
         {/* Table */}
        
        <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-md">
          <thead className="bg-gradient-to-r from-orange-400 to-orange-500 text-white">
            <tr>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">Username</th>
              <th className="py-3 px-6 text-left">Status</th>
            </tr>
          </thead>
          <tbody> 
            {filteredReports.map((report, index) => (
              <tr
                key={index}
                className={`border-b ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-gray-100"
                } hover:bg-gray-200 transition`}>

                <td className="py-3 px-6">{report.email}</td>
                <td className="py-3 px-6">{report.username}</td>
                <td className="py-3 px-6">{report.status}</td>
              </tr>

            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsPage;
