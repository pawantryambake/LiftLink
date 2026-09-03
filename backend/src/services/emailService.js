/**
 * @file emailService.js
 * @description Email delivery service using Nodemailer for sending transactional emails (password reset).
 */

const nodemailer = require('nodemailer');

/**
 * Creates Nodemailer transporter from SMTP environment variables.
 */
const createTransporter = () => {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (host && user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }

  // Null transporter fallback for development environment without active SMTP credentials
  return null;
};

/**
 * Send password reset email
 * @param {Object} options - { to, name, token }
 */
const sendPasswordResetEmail = async ({ to, name, token }) => {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const resetUrl = `${clientUrl}/reset-password?token=${token}`;
  const fromEmail = process.env.SMTP_FROM || '"LiftLink Security" <noreply@liftlink.com>';

  const subject = 'Reset your LiftLink password';

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>${subject}</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #F9F9F9; margin: 0; padding: 20px;">
      <div style="max-width: 560px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 16px; padding: 32px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
        
        <!-- Header -->
        <div style="border-b: 1px solid #E5E5E5; padding-bottom: 20px; margin-bottom: 24px;">
          <h1 style="font-size: 24px; font-weight: 900; color: #242428; text-transform: uppercase; margin: 0; letter-spacing: -0.5px;">
            LIFTLINK<span style="color: #FF6B35;">.</span>
          </h1>
          <p style="font-size: 11px; font-weight: 700; color: #9CA3AF; text-transform: uppercase; letter-spacing: 1.5px; margin-top: 4px;">
            Security Payload Notification
          </p>
        </div>

        <!-- Body -->
        <div style="color: #242428; font-size: 14px; line-height: 1.6;">
          <p style="margin-top: 0;">Hi <strong>${name || 'Member'}</strong>,</p>
          <p>We received a request to reset the password for your LiftLink account associated with <strong>${to}</strong>.</p>
          <p>Click the button below to set a new password. This link is valid for <strong>20 minutes</strong> and can only be used once:</p>
          
          <div style="text-align: center; margin: 32px 0;">
            <a href="${resetUrl}" style="background-color: #FF6B35; color: #FFFFFF; padding: 14px 28px; border-radius: 10px; font-weight: 800; font-size: 13px; text-decoration: none; text-transform: uppercase; letter-spacing: 1px; display: inline-block; box-shadow: 0 2px 6px rgba(255,107,53,0.3);">
              Reset Password
            </a>
          </div>

          <p style="font-size: 12px; color: #6B7280; word-break: break-all;">
            Or copy and paste this link into your browser:<br>
            <a href="${resetUrl}" style="color: #FF6B35;">${resetUrl}</a>
          </p>
        </div>

        <!-- Footer -->
        <div style="border-t: 1px solid #E5E5E5; margin-top: 32px; padding-top: 20px; font-size: 11px; color: #9CA3AF; text-align: center; line-height: 1.5;">
          <p style="margin: 0;">If you did not request a password reset, please ignore this message. Your account password will remain unchanged.</p>
          <p style="margin-top: 8px;">© ${new Date().getFullYear()} LiftLink Fitness. All rights reserved.</p>
        </div>

      </div>
    </body>
    </html>
  `;

  const text = `Hi ${name || 'Member'},\n\nWe received a request to reset your LiftLink password.\n\nPlease use the link below to set a new password (valid for 20 minutes):\n${resetUrl}\n\nIf you did not request this, please ignore this email.\n\n— LiftLink Team`;

  const transporter = createTransporter();

  if (transporter) {
    try {
      const info = await transporter.sendMail({
        from: fromEmail,
        to,
        subject,
        text,
        html,
      });
      console.log(`✉️ Password reset email sent to ${to} (MessageId: ${info.messageId})`);
      return { success: true, messageId: info.messageId, resetUrl };
    } catch (err) {
      console.error(`❌ SMTP Email Delivery Failed to ${to}:`, err.message);
      // Fallback log link for development troubleshooting
      console.log(`🔗 [DEV RESET LINK]: ${resetUrl}`);
      return { success: false, error: err.message, resetUrl };
    }
  } else {
    console.log(`ℹ️ SMTP credentials not set in process.env. Logged reset URL for dev:`);
    console.log(`🔗 [DEV RESET LINK]: ${resetUrl}`);
    return { success: true, isDevFallback: true, resetUrl };
  }
};

module.exports = {
  sendPasswordResetEmail,
};
