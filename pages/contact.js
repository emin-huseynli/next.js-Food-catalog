import React, { useState } from "react";

export default function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent: " + message);
    setMessage("");
  };

  return (
    <div className="p-8 min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4 text-amber-500">Contact Us</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md">
        <input
          type="text"
          placeholder="Your name"
          className="p-2 rounded border focus:outline-none focus:ring-2 focus:ring-amber-400"
          required
        />
        <input
          type="email"
          placeholder="Your email"
          className="p-2 rounded border focus:outline-none focus:ring-2 focus:ring-amber-400"
          required
        />
        <textarea
          placeholder="Your message"
          className="p-2 rounded border focus:outline-none focus:ring-2 focus:ring-amber-400"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-amber-500 text-white p-2 rounded hover:bg-amber-600 transition-colors duration-300"
        >
          Send
        </button>
      </form>
    </div>
  );
}
