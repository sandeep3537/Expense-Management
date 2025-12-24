import React, { useEffect, useState } from "react";

const DeviceManager = () => {
  const [sessions, setSessions] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`https://expence.sparktechas.com/get_sessions.php?user_id=${user.id}`)
      .then((res) => res.json())
      .then((data) => setSessions(data.sessions || []));
  }, []);

  const handleLogoutDevice = async (id) => {
    if (!window.confirm("Remove this device?")) return;

    const res = await fetch("https://expence.sparktechas.com/logout_device.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: id }),
    });

    const data = await res.json();
    if (data.status === "success") {
      alert("Device logged out!");
      setSessions((prev) => prev.filter((s) => s.id !== id));
    } else {
      alert("Error: " + data.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">Active Devices</h2>
      {sessions.map((session) => (
        <div
          key={session.id}
          className="flex items-center justify-between border-b py-3"
        >
          <div>
            <p className="font-semibold">{session.device_info}</p>
            <p className="text-sm text-gray-500">
              IP: {session.ip_address} | Logged in:{" "}
              {new Date(session.login_time).toLocaleString()}
            </p>
          </div>
          <button
            onClick={() => handleLogoutDevice(session.id)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default DeviceManager;
