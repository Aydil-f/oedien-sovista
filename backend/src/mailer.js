const nodemailer = require('nodemailer');

const port = Number(process.env.SMTP_PORT || 465);
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

async function sendOtp(to, code) {
  await transporter.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to,
    subject: 'Kode verifikasi Oedien Sovista',
    text: `Kode verifikasi kamu: ${code}\n\nBerlaku 10 menit. Jangan bagikan kode ini ke siapa pun.`,
  });
}

module.exports = { sendOtp };