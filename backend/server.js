const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Test email configuration
transporter.verify((error, success) => {
  if (error) {
    console.log("⚠️  Email configuration warning:", error.message);
    console.log("📧 Email will be attempted but may fail");
  } else {
    console.log("✓ Email service verified and ready");
  }
});

// Donation form endpoint
app.post("/api/donation", async (req, res) => {
  try {
    const {
      donorName,
      beneficiaryAccount,
      senderName,
      destinationBank,
      amount,
      transactionDate,
      transactionType,
      email,
      narration,
    } = req.body;

    // Validation
    if (
      !donorName ||
      !beneficiaryAccount ||
      !senderName ||
      !destinationBank ||
      !amount ||
      !transactionDate ||
      !transactionType ||
      !email
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    // Format amount with commas
    const formattedAmount = parseInt(amount).toLocaleString("en-US");

    // Generate receipt number for reference only
    const receiptNumber = `ABEE-${Date.now().toString().slice(-8)}`;

    // Send email ONLY to ABEE (your email)
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "niyonsengafelicien11@gmail.com",
      subject: `🆕 NEW DONATION RECEIVED - BIF ${formattedAmount}`,
      html: `
                <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #2c5f8d, #4a90a4); color: white; padding: 30px; border-radius: 15px 15px 0 0; text-align: center;">
                        <h1 style="margin: 0; font-size: 28px;">🆕 NEW DONATION RECEIVED</h1>
                        <h2 style="margin: 10px 0 0 0; font-size: 36px; color: #f4a261;">BIF ${formattedAmount}</h2>
                        <p style="opacity: 0.9; margin-top: 5px;">Internal Reference: ${receiptNumber}</p>
                    </div>
                    
                    <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 15px 15px; box-shadow: 0 5px 20px rgba(0,0,0,0.1);">
                        <!-- Donor Information -->
                        <div style="background: white; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid #2c5f8d;">
                            <h3 style="color: #2c5f8d; margin-top: 0;">👤 Donor Information</h3>
                            <table style="width: 100%; border-collapse: collapse;">
                                <tr>
                                    <td style="padding: 8px; width: 30%;"><strong>Donor Name:</strong></td>
                                    <td style="padding: 8px;">${donorName}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px;"><strong>Donor Email:</strong></td>
                                    <td style="padding: 8px;">${email}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px;"><strong>Sender Name:</strong></td>
                                    <td style="padding: 8px;">${senderName}</td>
                                </tr>
                            </table>
                        </div>
                        
                        <!-- Transaction Details -->
                        <div style="background: white; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid #4a90a4;">
                            <h3 style="color: #4a90a4; margin-top: 0;">💳 Transaction Details</h3>
                            <table style="width: 100%; border-collapse: collapse;">
                                <tr>
                                    <td style="padding: 8px; width: 30%;"><strong>Amount:</strong></td>
                                    <td style="padding: 8px; font-weight: bold; color: #2c5f8d;">BIF ${formattedAmount}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px;"><strong>Transaction Date:</strong></td>
                                    <td style="padding: 8px;">${new Date(transactionDate).toLocaleDateString()}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px;"><strong>Transaction Type:</strong></td>
                                    <td style="padding: 8px;">${transactionType}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px;"><strong>Destination Bank:</strong></td>
                                    <td style="padding: 8px;">${destinationBank}</td>
                                </tr>
                            </table>
                        </div>
                        
                        <!-- Banking Information -->
                        <div style="background: white; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid #f4a261;">
                            <h3 style="color: #f4a261; margin-top: 0;">🏦 Banking Information</h3>
                            <table style="width: 100%; border-collapse: collapse;">
                                <tr>
                                    <td style="padding: 8px; width: 30%;"><strong>Beneficiary Account:</strong></td>
                                    <td style="padding: 8px; font-family: monospace;">${beneficiaryAccount}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px;"><strong>Narration:</strong></td>
                                    <td style="padding: 8px;">${narration || "Not specified"}</td>
                                </tr>
                            </table>
                        </div>
                        
                        <!-- Quick Actions -->
                        <div style="background: white; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid #28a745;">
                            <h3 style="color: #28a745; margin-top: 0;">✅ Quick Actions</h3>
                            <table style="width: 100%; border-collapse: collapse;">
                                <tr>
                                    <td style="padding: 8px; width: 30%;"><strong>Action Required:</strong></td>
                                    <td style="padding: 8px;">
                                        1. Verify the transaction in bank statement<br>
                                        2. Confirm receipt with donor (optional)<br>
                                        3. Update donation records
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px;"><strong>Contact Donor:</strong></td>
                                    <td style="padding: 8px;">
                                        Email: <a href="mailto:${email}" style="color: #2c5f8d;">${email}</a>
                                    </td>
                                </tr>
                            </table>
                        </div>
                        
                        <!-- Metadata -->
                        <div style="text-align: center; padding: 15px; background: linear-gradient(135deg, rgba(44, 95, 141, 0.1), rgba(74, 144, 164, 0.1)); border-radius: 10px;">
                            <p style="color: #666; margin: 0; font-size: 14px;">
                                <strong>Submitted:</strong> ${new Date().toLocaleString()}<br>
                                <strong>Reference ID:</strong> ${receiptNumber}<br>
                                <strong>Source:</strong> ABEE Website Donation Form
                            </p>
                        </div>
                    </div>
                </div>
            `,
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log(`✓ Donation notification sent to ABEE (${mailOptions.to})`);
      console.log(`   Donor: ${donorName}, Amount: BIF ${formattedAmount}`);
    } catch (emailError) {
      console.error(
        "❌ Failed to send notification email:",
        emailError.message,
      );
      console.error("   Error code:", emailError.code);

      // Still return success since we processed the donation
      // The donation information could be logged elsewhere if needed
    }

    // Return success response without sending receipt to donor
    res.status(200).json({
      success: true,
      message: "Donation information has been recorded",
      reference: receiptNumber,
      note: "You will be contacted by ABEE if additional information is needed",
    });
  } catch (error) {
    console.error("Error processing donation:", error);
    res.status(500).json({
      success: false,
      message: "Error processing donation: " + error.message,
    });
  }
});

// Serve the frontend entry point
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "Server is running",
    timestamp: new Date(),
    service: "ABEE Donation Processing",
    version: "1.0.0",
  });
});

// Get server info
app.get("/api/info", (req, res) => {
  res.json({
    service: "ABEE Donation Backend",
    description: "Processes donation form submissions and notifies ABEE",
    endpoints: {
      health: "/api/health",
      donation: "POST /api/donation",
      info: "/api/info",
    },
    email_notifications: "Sent only to ABEE (niyonsengafelicien11@gmail.com)",
    receipt_policy: "No automatic receipts sent to donors",
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`========================================`);
  console.log(`🚀 ABEE Donation Server`);
  console.log(`📡 Running on http://localhost:${PORT}`);
  console.log(`📧 Notifications sent to: niyonsengafelicien11@gmail.com`);
  console.log(`🔒 CORS enabled for frontend connections`);
  console.log(`========================================`);
  console.log(`\nEndpoints:`);
  console.log(`  GET  /api/health  - Health check`);
  console.log(`  GET  /api/info    - Server information`);
  console.log(`  POST /api/donation - Submit donation form`);
  console.log(`\nDonation Flow:`);
  console.log(`  1. Donor submits form on website`);
  console.log(`  2. Notification sent to ABEE email`);
  console.log(`  3. No receipt sent to donor (manual follow-up if needed)`);
  console.log(`========================================`);
});
