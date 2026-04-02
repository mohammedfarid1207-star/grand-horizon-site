"use client";

import React, { useState } from "react";

export default function Page() {
  const [showBooking, setShowBooking] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("https://formsubmit.co/ajax/management@stayghh.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    alert("Message sent!");
  };

  return (
    <div style={{ fontFamily: "Arial" }}>
      <section style={{ background: "#1e293b", color: "white", padding: "60px", textAlign: "center" }}>
        <img src="/grand-horizon-logo.png" width="200" alt="Logo" />
        <h1>Grand Horizon Hospitality</h1>
        <button onClick={() => setShowBooking(true)}>Book Your Stay</button>
      </section>

      {showBooking && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ background: "white", padding: 20 }}>
            <h2>Choose Property</h2>
            <button onClick={() => window.open("https://www.choicehotels.com/en-uk/minnesota/virginia/quality-inn-hotels/mn204", "_blank")}>Virginia</button>
            <button onClick={() => window.open("https://www.choicehotels.com/en-uk/minnesota/brainerd/quality-inn-hotels/mn094", "_blank")}>Brainerd</button>
            <button onClick={() => setShowBooking(false)}>Close</button>
          </div>
        </div>
      )}

      <section style={{ padding: 40 }}>
        <h2>Contact Us</h2>
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
          <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
          <input name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} />
          <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} />
          <button type="submit">Send</button>
        </form>
      </section>
    </div>
  );
}
