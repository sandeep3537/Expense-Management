import React, { useEffect, useState } from "react";
import { getExpenses } from "../services/authService";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const ExpenseReport = () => {
    const [userId, setUserId] = useState(null);
    const [expenses, setExpenses] = useState([]);
    const [filteredExpenses, setFilteredExpenses] = useState([]);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser?.id) {
            setUserId(storedUser.id);
            fetchExpenses(storedUser.id);
        } else {
            alert("User not logged in!");
        }
    }, []);

    const fetchExpenses = async (uid) => {
        try {
            const response = await getExpenses(uid);
            const data = response.data;
            if (data.success) setExpenses(data.data);
        } catch (error) {
            console.error("Error fetching expenses:", error);
        }
    };

    const handleFilter = () => {
        if (!startDate || !endDate) {
            alert("Please select both start and end dates!");
            return;
        }

        const filtered = expenses.filter(
            (exp) => exp.expense_date >= startDate && exp.expense_date <= endDate
        );
        setFilteredExpenses(filtered);
    };

    const handleDownloadPDF = () => {
        if (filteredExpenses.length === 0) {
            alert("No data to generate report!");
            return;
        }

        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.text("Expense Report", 14, 20);
        doc.setFontSize(11);
        doc.text(`Duration: ${startDate} to ${endDate}`, 14, 30);

        const tableColumn = ["Date", "Type", "Description", "Amount (₹)"];
        const tableRows = [];

        filteredExpenses.forEach((exp) => {
            tableRows.push([
                exp.expense_date,
                exp.type_name || "N/A",
                exp.description || "-",
                exp.amount,
            ]);
        });

        const total = filteredExpenses.reduce(
            (sum, exp) => sum + parseFloat(exp.amount || 0),
            0
        );
        tableRows.push(["", "", "Total", `₹${total.toLocaleString()}`]);

        doc.autoTable({
            startY: 40,
            head: [tableColumn],
            body: tableRows,
            styles: { fontSize: 10, cellPadding: 4 },
            headStyles: { fillColor: [63, 81, 181] },
            alternateRowStyles: { fillColor: [245, 245, 245] },
        });

        doc.save(`Expense_Report_${startDate}_to_${endDate}.pdf`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-4 sm:p-6 md:p-10">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-4 sm:p-6 md:p-8 border border-gray-100">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 flex items-center gap-2 justify-center sm:justify-start">
                    <span className="text-3xl sm:text-4xl">📑</span>
                    Generate Expense Report
                </h1>

                {/* Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1 text-sm">
                            Start Date
                        </label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full border rounded-xl px-4 py-2 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1 text-sm">
                            End Date
                        </label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full border rounded-xl px-4 py-2 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                    </div>
                    <div className="flex items-end">
                        <button
                            onClick={handleFilter}
                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:opacity-90 transition"
                        >
                            Filter
                        </button>
                    </div>
                </div>

                {/* Expense Table */}
                {filteredExpenses.length > 0 ? (
                    <>
                        <div className="overflow-x-auto rounded-lg border border-gray-200">
                            <table className="min-w-full text-sm">
                                <thead className="bg-indigo-600 text-white text-left">
                                    <tr>
                                        <th className="px-3 sm:px-4 py-2">Date</th>
                                        <th className="px-3 sm:px-4 py-2">Type</th>
                                        <th className="px-3 sm:px-4 py-2">Description</th>
                                        <th className="px-3 sm:px-4 py-2 text-right">
                                            Amount (₹)
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredExpenses.map((exp) => (
                                        <tr
                                            key={exp.id}
                                            className="border-b hover:bg-gray-50 transition"
                                        >
                                            <td className="px-3 sm:px-4 py-2">{exp.expense_date}</td>
                                            <td className="px-3 sm:px-4 py-2">{exp.type_name}</td>
                                            <td className="px-3 sm:px-4 py-2 truncate max-w-[150px] sm:max-w-none">
                                                {exp.description}
                                            </td>
                                            <td className="px-3 sm:px-4 py-2 text-right font-semibold">
                                                ₹{exp.amount}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
                            <p className="text-lg sm:text-xl font-bold text-gray-800">
                                Total: ₹
                                {filteredExpenses
                                    .reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0)
                                    .toLocaleString()}
                            </p>
                            <button
                                onClick={handleDownloadPDF}
                                className="w-full sm:w-auto bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition"
                            >
                                Download PDF
                            </button>
                        </div>
                    </>
                ) : (
                    <p className="text-gray-500 text-center mt-10 text-sm sm:text-base">
                        No expenses found for the selected duration.
                    </p>
                )}
            </div>
        </div>
    );
};
export default ExpenseReport;