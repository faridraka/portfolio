function contactEmailTemplate({ name, email, message }) {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2>📩 New Contact Form Submission</h2>

      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>

      <hr />

      <p><strong>Message:</strong></p>
      <p>${message}</p>

      <hr />
      <small>
        Email ini dikirim otomatis dari contact form website Anda.
      </small>
    </div>
  `;
}

export default contactEmailTemplate;
