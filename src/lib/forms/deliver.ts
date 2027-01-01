import 'server-only';
import nodemailer from 'nodemailer';
import { FORM_RULES, type FormKind } from './rules';

/** Mails one form to FORM_DELIVERY_TO. Throws when it was not handed over, so nobody is told it arrived. */
export async function deliverForm(kind: FormKind, values: Record<string, string>, locale: string): Promise<void> {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASSWORD: pass, FORM_DELIVERY_TO: to } = process.env;
  if (!host || !user || !pass || !to) throw new Error('Form delivery is not set up');
  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host, port, secure: port === 465, requireTLS: port !== 465, auth: { user, pass },
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
  });
  const about = values.topic || values.issue || values.tool || (values.rating && `${values.rating}/5`) || '';
  await transport.sendMail({
    from: { name: 'VastuCart website', address: user },
    to,
    replyTo: values.email || undefined,
    subject: `[VastuCart] ${FORM_RULES[kind].subject}${about ? `: ${about}` : ''}`,
    text: Object.entries(values).filter(([, v]) => v).map(([k, v]) => (k === 'message' ? `\n${v}` : `${k}: ${v}`)).concat(`\nPage language: ${locale}`).join('\n'),
  });
}
