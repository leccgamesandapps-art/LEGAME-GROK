import nodemailer from 'nodemailer';

export interface EmailDeliveryStatus {
  attempted: boolean;
  sent: boolean;
  status: 'sent' | 'not_configured' | 'failed';
  provider: 'gmail_smtp';
  messageId?: string;
  error?: string;
  timestamp: string;
}

interface GmailSmtpConfig {
  configured: boolean;
  host: string;
  port: number;
  secure: boolean;
  requireTls: boolean;
  user: string;
  pass: string;
  from: string;
  configError?: string;
}

function extractEmailAddress(raw: string): string {
  const match = raw.match(/<([^>]+)>/);
  return (match ? match[1] : raw).trim();
}

function formatLegameSender(fromRaw: string, userFallback: string): string {
  const email = extractEmailAddress(fromRaw || userFallback);
  return email ? `LEGAME <${email}>` : '';
}

function getGmailSmtpConfig(): GmailSmtpConfig {
  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim() || 'smtp.gmail.com';
  const parsedPort = Number(process.env.SMTP_PORT || 587);
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 587;
  const secure = port === 465 && process.env.SMTP_SECURE === 'true';
  const requireTls = !secure;
  const user = (process.env.SMTP_USER || '').trim();
  const pass = process.env.SMTP_PASS || '';
  const from = formatLegameSender((process.env.SMTP_FROM || '').trim(), user);

  let configError: string | undefined;
  if (!user || !pass) {
    configError = 'Gmail SMTP is not configured. Set SMTP_USER and SMTP_PASS (App Password).';
  } else if (!from) {
    configError = 'SMTP_FROM or SMTP_USER must contain a valid sender email.';
  }

  return {
    configured: Boolean(host && user && pass && from && !configError),
    host,
    port,
    secure,
    requireTls,
    user,
    pass,
    from,
    configError,
  };
}

function createGmailTransporter(cfg: GmailSmtpConfig) {
  return nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    requireTLS: cfg.requireTls,
    auth: { user: cfg.user, pass: cfg.pass },
    tls: { minVersion: 'TLSv1.2' },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

export function isEmailDeliveryConfigured(): boolean {
  return getGmailSmtpConfig().configured;
}

export async function sendLegameEmail(params: {
  to: string;
  subject: string;
  text: string;
  html?: string;
}): Promise<EmailDeliveryStatus> {
  const timestamp = new Date().toISOString();
  const cfg = getGmailSmtpConfig();

  if (!cfg.configured) {
    return {
      attempted: false,
      sent: false,
      status: 'not_configured',
      provider: 'gmail_smtp',
      error: cfg.configError,
      timestamp,
    };
  }

  try {
    const transporter = createGmailTransporter(cfg);
    const info = await transporter.sendMail({
      from: cfg.from,
      to: params.to,
      subject: params.subject,
      text: params.text,
      html: params.html || params.text.replace(/\n/g, '<br>'),
    });

    return {
      attempted: true,
      sent: true,
      status: 'sent',
      provider: 'gmail_smtp',
      messageId: info.messageId,
      timestamp,
    };
  } catch (err: any) {
    const msg = err?.message || 'Gmail SMTP delivery failed.';
    let error = 'Gmail SMTP delivery failed.';
    if (/EAUTH|535|Invalid login/i.test(msg)) {
      error = 'Gmail SMTP authentication failed. Check SMTP_USER and App Password.';
    } else if (/ETIMEDOUT|ECONNREFUSED|ENOTFOUND/i.test(msg)) {
      error = 'Unable to reach Gmail SMTP on port 587.';
    }
    return {
      attempted: true,
      sent: false,
      status: 'failed',
      provider: 'gmail_smtp',
      error,
      timestamp,
    };
  }
}

export async function verifyGmailSmtpConnection(): Promise<{
  configured: boolean;
  connected: boolean;
  host: string;
  port: number;
  error?: string;
}> {
  const cfg = getGmailSmtpConfig();
  if (!cfg.configured) {
    return { configured: false, connected: false, host: cfg.host, port: cfg.port, error: cfg.configError };
  }
  try {
    const transporter = createGmailTransporter(cfg);
    await transporter.verify();
    return { configured: true, connected: true, host: cfg.host, port: cfg.port };
  } catch (err: any) {
    return {
      configured: true,
      connected: false,
      host: cfg.host,
      port: cfg.port,
      error: err?.message || 'SMTP verify failed',
    };
  }
}
