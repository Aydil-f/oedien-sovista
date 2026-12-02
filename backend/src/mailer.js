// Pengiriman email lewat API Brevo (HTTPS), karena Railway memblokir SMTP.
// Butuh Node 18+ (fetch bawaan).

async function sendOtp(to, code) {
  const apiKey = process.env.BREVO_API_KEY;
  const fromEmail = process.env.MAIL_FROM_EMAIL;
  const fromName = process.env.MAIL_FROM_NAME || 'Oedien Sovista';

  if (!apiKey || !fromEmail) {
    throw new Error('BREVO_API_KEY atau MAIL_FROM_EMAIL belum diisi');
  }

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'content-type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: fromName, email: fromEmail },
      to: [{ email: to }],
      subject: `Kode verifikasi ${fromName}: ${code}`,
      textContent: `Kode verifikasi Anda: ${code}. Berlaku 10 menit. Jangan bagikan kode ini kepada siapa pun.`,
      htmlContent: `
        <div style="font-family:Arial,sans-serif;max-width:420px;margin:auto;padding:24px">
          <h2 style="margin:0 0 12px">${fromName}</h2>
          <p>Gunakan kode berikut untuk menyelesaikan pendaftaran:</p>
          <p style="font-size:32px;font-weight:bold;letter-spacing:8px;margin:16px 0">${code}</p>
          <p style="color:#666;font-size:13px">Berlaku 10 menit. Jangan bagikan kode ini kepada siapa pun.</p>
        </div>`,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Brevo ${res.status}: ${body}`);
  }
}

module.exports = { sendOtp };