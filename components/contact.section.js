"use client";

import { useState } from "react";
import Button from "./global/Button";
import sendContactEmail from "@/lib/send-email";

export default function ContactSection() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await sendContactEmail(formData);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      className="
        max-w-xl mx-auto
        mt-20
        mb-10
        md:px-6
      "
      id="contact"
    >
      <h2 className="text-xl md:text-3xl font-bold text-center mb-8">
        Contact Me
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
        autoComplete="off"
      >
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Your Name"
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

        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "SENDING..." : "SEND MESSAGE"}
        </Button>

        {status === "success" && (
          <p className="text-green-500 text-sm text-center">
            Message sent successfully!
          </p>
        )}

        {status === "error" && (
          <p className="text-red-500 text-sm text-center">
            Failed to send message.
          </p>
        )}
      </form>
    </section>
  );
}
