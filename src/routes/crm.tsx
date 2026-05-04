import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/crm")({
  component: CRM,
});

function CRM() {
  const [leads, setLeads] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [source, setSource] = useState("");
  const [dashboard, setDashboard] = useState(null);

  const API = "http://127.0.0.1:8000";

  const fetchLeads = async () => {
    const res = await fetch(`${API}/leads`);
    const data = await res.json();
    setLeads(data);
  };

  const fetchDashboard = async () => {
    const res = await fetch(`${API}/dashboard`);
    const data = await res.json();
    setDashboard(data);
  };

  useEffect(() => {
    fetchLeads();
    fetchDashboard();
  }, []);

  const addLead = async () => {
    await fetch(`${API}/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: Date.now(),
        name,
        phone,
        source,
        status: "New",
        owner: "",
        visit_date: ""
      })
    });

    setName("");
    setPhone("");
    setSource("");
    fetchLeads();
    fetchDashboard();
  };

  const updateStatus = async (id: number) => {
    const status = prompt("Enter status (New, Contacted, Visit Scheduled, Closed)");
    if (!status) return;

    await fetch(`${API}/leads/${id}?status=${status}`, {
      method: "PUT"
    });

    fetchLeads();
    fetchDashboard();
  };

  const assignOwner = async (id: number) => {
    const owner = prompt("Enter owner name");
    if (!owner) return;

    await fetch(`${API}/assign/${id}?owner=${owner}`, {
      method: "PUT"
    });

    fetchLeads();
  };

  const scheduleVisit = async (id: number) => {
    const date = prompt("Enter visit date (YYYY-MM-DD)");
    if (!date) return;

    await fetch(`${API}/schedule/${id}?visit_date=${date}`, {
      method: "PUT"
    });

    fetchLeads();
  };

  
    return (
  <div style={{
    maxWidth: "900px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Arial"
  }}>
    <h1 style={{
      fontSize: "28px",
      fontWeight: "bold",
      marginBottom: "20px"
    }}>
      Lead Management CRM
    </h1>

    <h2>Add Lead</h2>

    <div style={{
      display: "flex",
      gap: "10px",
      marginBottom: "20px"
    }}>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <input placeholder="Source" value={source} onChange={(e) => setSource(e.target.value)} />

      <button style={{
        background: "black",
        color: "white",
        padding: "8px 12px",
        borderRadius: "6px"
      }} onClick={addLead}>
        Add Lead
      </button>
    </div>

    <h2 style={{ marginBottom: "10px" }}>Leads</h2>

    {leads.map((lead: any) => (
  <div key={lead.id} style={{
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "16px",
    marginBottom: "12px",
    background: "#ffffff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
  }}>
    <h3 style={{ marginBottom: "8px" }}>{lead.name}</h3>

    <p style={{ margin: "4px 0" }}>
      <b>Status:</b> 
      <span style={{
        marginLeft: "6px",
        padding: "2px 8px",
        borderRadius: "6px",
        background: "#f3f4f6"
      }}>
        {lead.status}
      </span>
    </p>

    <p style={{ margin: "4px 0" }}>
      <b>Owner:</b> {lead.owner || "Not Assigned"}
    </p>

    <p style={{ margin: "4px 0" }}>
      <b>Visit:</b> {lead.visit_date || "Not Scheduled"}
    </p>

    <div style={{
      display: "flex",
      gap: "8px",
      marginTop: "10px"
    }}>
      <button onClick={() => updateStatus(lead.id)}>Update</button>
      <button onClick={() => assignOwner(lead.id)}>Assign</button>
      <button onClick={() => scheduleVisit(lead.id)}>Schedule</button>
    </div>
  </div>
))}

    <div style={{
      marginTop: "30px",
      padding: "15px",
      border: "1px solid #ddd",
      borderRadius: "10px"
    }}>
      <h2>Dashboard</h2>
      {dashboard && (
        <>
          <p><b>Total Leads:</b> {dashboard.total_leads}</p>
          <pre>{JSON.stringify(dashboard.status_summary, null, 2)}</pre>
        </>
      )}
    </div>
  </div>
);
}