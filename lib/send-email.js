"use server";

import nodemailer from "nodemailer";
import contactEmailTemplate from "./template-email";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

async function sendContactEmail(formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  if (!name || !email || !message) {
    throw new Error("Form data is missing");
  }

  return transporter.sendMail({
    from: `"Contact Form" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `New Message from ${name}`,
    html: contactEmailTemplate({ name, email, message }),
  });
}

export default sendContactEmail;
