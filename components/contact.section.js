"use client";

import { useState } from "react";
import Button from "./global/Button";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // sementara hanya log (nanti bisa kirim ke API / Email)
    console.log(form);

    alert("Message sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      className="
        max-w-xl mx-auto
        mt-20
        md:px-6
      "
    >
      <h2 className="text-xl md:text-3xl font-bold text-center mb-8">Contact Me</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" autoComplete="off">
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          className="
            w-full
            px-4 py-3
            rounded-lg
            border border-rich-black-6
            bg-rich-black-1
            text-rich-black-8
            focus:outline-none
            focus:ring-2
            focus:ring-vivid-yellow-6
          "
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          className="
            w-full
            px-4 py-3
            rounded-lg
            border border-rich-black-6
            bg-rich-black-1
            text-rich-black-8
            focus:outline-none
            focus:ring-2
            focus:ring-vivid-yellow-6
          "
        />

        {/* Message */}
        <textarea
          name="message"
          placeholder="Your Message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          required
          className="
            w-full
            px-4 py-3
            rounded-lg
            border border-rich-black-6
            bg-rich-black-1
            text-rich-black-8
            resize-none
            focus:outline-none
            focus:ring-2
            focus:ring-vivid-yellow-6
          "
        />

        <Button>SEND MESSAGE</Button>
      </form>
    </section>
  );
}
