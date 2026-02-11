/**
 * Email service using Nodemailer.
 * Sends notification emails when new enquiries are submitted.
 */
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Send notification email to the studio when a new enquiry arrives.
 */
async function sendEnquiryNotification(enquiry) {
  const mailOptions = {
    from: `"Creative Layout" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    subject: `New Enquiry from ${enquiry.name}`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 32px; background: #0a0f1e; color: #f0ece4; border-radius: 8px;">
        <h2 style="color: #c8a45e; margin-top: 0;">New Enquiry Received</h2>
        <hr style="border: none; border-top: 1px solid rgba(200,164,94,0.2); margin: 20px 0;" />
        <table style="width: 100%; font-size: 14px; line-height: 1.8;">
          <tr>
            <td style="color: #938f86; padding: 4px 12px 4px 0; vertical-align: top; white-space: nowrap;">Name</td>
            <td style="color: #f0ece4;">${enquiry.name}</td>
          </tr>
          <tr>
            <td style="color: #938f86; padding: 4px 12px 4px 0; vertical-align: top;">Email</td>
            <td><a href="mailto:${enquiry.email}" style="color: #c8a45e;">${enquiry.email}</a></td>
          </tr>
          <tr>
            <td style="color: #938f86; padding: 4px 12px 4px 0; vertical-align: top;">Phone</td>
            <td style="color: #f0ece4;">${enquiry.phone || "—"}</td>
          </tr>
        </table>
        <hr style="border: none; border-top: 1px solid rgba(200,164,94,0.2); margin: 20px 0;" />
        <h3 style="color: #c8a45e; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em;">Message</h3>
        <p style="color: #c8c3b8; white-space: pre-wrap; line-height: 1.7;">${enquiry.message}</p>
        <hr style="border: none; border-top: 1px solid rgba(200,164,94,0.2); margin: 20px 0;" />
        <p style="color: #938f86; font-size: 12px;">This enquiry was submitted via the Creative Layout website.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✓ Notification email sent for enquiry from ${enquiry.name}`);
  } catch (err) {
    // Log but don't crash — email failure shouldn't block enquiry saving
    console.error("✗ Email send error:", err.message);
  }
}

/**
 * Verify email transport on startup (optional health check).
 */
async function verifyEmailTransport() {
  try {
    await transporter.verify();
    console.log("✓ Email transport ready");
  } catch (err) {
    console.warn("⚠ Email transport check failed:", err.message);
    console.warn(
      "  Enquiries will still be saved, but email notifications may not work.",
    );
  }
}

module.exports = { sendEnquiryNotification, verifyEmailTransport };
