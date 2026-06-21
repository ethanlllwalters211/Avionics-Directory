"use client";

import { useState } from "react";

export default function LeadForm({ shopId, shopName }: { shopId: string; shopName: string }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", aircraft: "", project: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, shop_id: shopId }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-5 text-green-800">
        <p className="font-semibold">Message sent!</p>
        <p className="text-sm mt-1">We've forwarded your inquiry to {shopName}. They'll be in touch soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <h3 className="font-semibold text-gray-800">Request a Quote</h3>
      <div className="grid grid-cols-2 gap-3">
        <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-blue-500" />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-blue-500" />
        <input placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-blue-500" />
        <input placeholder="Aircraft (e.g. Cessna 172)" value={form.aircraft} onChange={(e) => setForm({ ...form, aircraft: e.target.value })}
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-blue-500" />
      </div>
      <select value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })}
        className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-blue-500">
        <option value="">Project type (optional)</option>
        <option>Glass cockpit / panel upgrade</option>
        <option>Autopilot install</option>
        <option>ADS-B install</option>
        <option>Pitot-static / transponder cert</option>
        <option>Engine monitor install</option>
        <option>Other</option>
      </select>
      <textarea required rows={4} placeholder="Describe your project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-blue-500" />
      <button type="submit" disabled={status === "sending"}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded text-sm disabled:opacity-60 w-full">
        {status === "sending" ? "Sending…" : "Send Inquiry"}
      </button>
      {status === "error" && <p className="text-red-600 text-sm">Something went wrong. Please try calling the shop directly.</p>}
    </form>
  );
}
