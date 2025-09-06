// Save this file as /app/api/contact/route.js
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const formData = await request.json();
    const { fullName, email, phone, inquiryType, subject, message } = formData;

    // Create a transporter with AWS SES SMTP credentials
    const transporter = nodemailer.createTransport({
      host: process.env.AWS_SES_SMTP_HOST, // e.g., "email-smtp.us-east-1.amazonaws.com"
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.AWS_SES_SMTP_USERNAME,
        pass: process.env.AWS_SES_SMTP_PASSWORD,
      },
    }); // Email content for admin notification
    const adminMailOptions = {
      from: process.env.EMAIL_FROM, // Your verified email in AWS SES
      to: process.env.EMAIL_TO, // Where to receive the contact form submissions
      replyTo: email,
      subject: `Hyreso Contact Form: ${subject} - ${fullName}`,
      text: `
Name: ${fullName}
Email: ${email}
Phone: ${phone || "Not provided"}
Inquiry Type: ${inquiryType || "Not specified"}
Subject: ${subject}
Message: ${message}
      `,
      html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #4a5568;">New contact form submission from Hyreso</h2>
  <table style="width: 100%; border-collapse: collapse;">
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Name:</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${fullName}</td>
    </tr>
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email:</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${email}">${email}</a></td>
    </tr>
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Phone:</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${
        phone || "Not provided"
      }</td>
    </tr>    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Inquiry Type:</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${
        inquiryType || "Not specified"
      }</td>
    </tr>
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Subject:</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${subject}</td>
    </tr>
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Message:</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${message}</td>
    </tr>
  </table>
</div>
      `,
    }; // Send admin notification email
    await transporter.sendMail(adminMailOptions);

    // Send auto-response to user
    if (email) {
      const userMailOptions = {
        from: process.env.EMAIL_FROM,
        to: email,
        subject: "Thank you for contacting Hyreso",
        text: `
Dear ${fullName},

Thank you for reaching out to Hyreso. We have received your inquiry and our team will get back to you shortly.

Here's a summary of the information you provided:
- Name: ${fullName}
- Phone: ${phone}
- Email: ${email}
- Inquiry Type: ${inquiryType}
- Subject: ${subject}
- Message: ${message}

At Hyreso, we're dedicated to connecting talented professionals with great opportunities. Our team is committed to providing you with the assistance you need.

If you have any urgent questions, please feel free to call us at ${
          process.env.COMPANY_PHONE || "(555) 123-4567"
        }.

Best regards,
The Hyreso Team
        `,
        html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  
  <div style="background-color: #f9fafb; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
    <h2 style="color: #3b82f6; margin-top: 0;">Thank You for Contacting Us</h2>    <p>Dear <strong>${fullName}</strong>,</p>
    <p>Thank you for reaching out to Hyreso. We have received your inquiry and our team will get back to you shortly.</p>
    
    <div style="background-color: white; border-radius: 6px; padding: 15px; margin: 20px 0;">
      <h3 style="color: #4b5563; margin-top: 0;">Information Received:</h3>
      <ul style="padding-left: 20px; color: #4b5563;">
        <li><strong>Name:</strong> ${fullName}</li>
        <li><strong>Phone:</strong> ${phone}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Inquiry Type:</strong> ${inquiryType}</li>
        <li><strong>Subject:</strong> ${subject}</li>
        <li><strong>Message:</strong> ${message}</li>
      </ul>
    </div>
    
    <p>At Hyreso, we're dedicated to connecting talented professionals with great opportunities. Our team is committed to providing you with the assistance you need.</p>
    
    <p>If you have any urgent questions, please feel free to call us at <strong>${
      process.env.COMPANY_PHONE || "(555) 123-4567"
    }</strong>.</p>
  </div>
  
  <div style="text-align: center; color: #6b7280; font-size: 14px;">    <p>Best regards,<br /><strong>The Hyreso Team</strong></p>
    <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
      <p>© ${new Date().getFullYear()} Hyreso. All rights reserved.</p>
      <p><a href="https://Hyreso.com" style="color: #3b82f6; text-decoration: none;">www.Hyreso.com</a></p>
    </div>
  </div>
</div>
        `,
      };

      // Send confirmation email to user
      await transporter.sendMail(userMailOptions);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
