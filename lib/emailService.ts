import dotenv from 'dotenv';
dotenv.config();
import { Resend } from 'resend';

let _resend: Resend | null = null;
function getResend(): Resend {
  if (!_resend) {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY is not set');
    }
    _resend = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend;
}

const FROM = process.env.EMAIL_FROM as string;
const ALERTS = process.env.EMAIL_ALERTS as string;
export const DISPATCH_DAYS = process.env.DISPATCH_DAYS || '5';

// Images in the emails load from the live site (public/email)
const SITE = (process.env.SITE_URL || 'https://tech-girls-squad.netlify.app').replace(/\/$/, '');
const IMG = `${SITE}/email`;

const firstName = (fullName = ''): string =>
  String(fullName ?? '').trim().split(/\s+/)[0] || 'there';

const naira = (amount: number | string): string =>
  Number(amount).toLocaleString('en-NG');

const formatDate = (date: Date = new Date()): string =>
  new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'long',
    timeZone: 'Africa/Lagos'
  }).format(date);

const esc = (s: unknown): string =>
  String(s ?? '').replace(/[&<>"']/g, (c) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return map[c];
  });

// Plain text for subject lines (no HTML escaping, no line breaks)
const plain = (s: unknown): string => String(s ?? '').replace(/[\r\n]+/g, ' ').trim();

// Escaped, with the sender's line breaks kept
const escLines = (s: unknown): string => esc(String(s ?? '').trim()).replace(/\r?\n/g, '<br/>');

const copyWord = (n: number | string): string => (Number(n) === 1 ? 'copy' : 'copies');

interface Address {
  line?: string;
  landmark?: string;
  lga?: string;
  state?: string;
  country?: string;
}

// The landmark is a reference point near the address, so it is shown on its own line
const addressParts = (address: Address | null | undefined) => {
  if (!address || typeof address !== 'object') return null;
  const street = [address.line, address.lga, address.state]
    .map((p) => String(p ?? '').trim())
    .filter(Boolean)
    .join(', ');
  const landmark = String(address.landmark ?? '').trim();
  return street || landmark ? { street, landmark } : null;
};

// Someone the buyer knows, who receives the posted copies
interface Recipient {
  fullName: string;
  phone?: string | null;
  email?: string | null;
}

// ---------- Design ----------

const C = {
  primary: '#9e005d',
  ink: '#111111',
  body: '#333333',
  muted: '#6b6b6b',
  panel: '#f2ebdf',
  pink: '#ffdae8',
  page: '#f2ebdf',
  line: 'rgba(0,0,0,0.08)'
};
const HEAD = "'Fredoka','Arial Rounded MT Bold','Trebuchet MS',Arial,sans-serif";
const BODY = "'Manrope','Segoe UI',Helvetica,Arial,sans-serif";

type Hero = 'order' | 'gift' | 'donation';

function layout(opts: { title: string; preheader: string; hero?: Hero; body: string; alert?: boolean }): string {
  const { title, preheader, hero, body, alert = false } = opts;
  return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">
<title>${esc(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600&family=Manrope:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  body{margin:0;padding:0}
  a{color:${C.primary}}
  @media (max-width:620px){
    .px{padding-left:20px!important;padding-right:20px!important}
    .panel{padding:6px 16px 12px!important}
    .hero{width:220px!important}
    .h1{font-size:26px!important}
    .outer{padding:12px 8px!important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:${C.page}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background:${C.page}">
<tr><td align="center" class="outer" style="padding:28px 12px">
<!--[if mso]><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden">
    <tr><td style="height:6px;line-height:6px;font-size:0;background:${C.primary}">&nbsp;</td></tr>
    ${alert ? '' : `<tr><td align="center" style="padding:28px 40px 4px"><img src="${IMG}/logo.png" width="84" alt="Tech Girls Squad" style="display:block;border:0;width:84px;height:auto;font-family:${HEAD};font-size:18px;color:${C.primary}"></td></tr>`}
    ${hero ? `<tr><td align="center" style="padding:8px 40px 0"><img src="${IMG}/${hero}.png" width="280" alt="" class="hero" style="display:block;border:0;width:280px;max-width:100%;height:auto"></td></tr>` : ''}
    ${body}
    <tr><td class="px" style="padding:28px 40px 30px;background:${C.pink}">
      <p style="margin:0;font-family:${HEAD};font-weight:600;font-size:17px;color:${C.ink}">Tech Girls Squad</p>
      <p style="margin:4px 0 0;font-family:${BODY};font-size:13px;line-height:1.55;color:${C.body}">An initiative of Tech4Dev, delivered through Women Techsters</p>
      ${alert ? '' : `<p style="margin:10px 0 0;font-family:${BODY};font-size:13px"><a href="${SITE}" style="color:${C.primary};font-weight:700;text-decoration:underline">Visit our website</a></p>`}
    </td></tr>
  </table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`;
}

const heading = (text: string): string =>
  `<tr><td class="px" style="padding:20px 40px 0"><h1 class="h1" style="margin:0;font-family:${HEAD};font-weight:600;font-size:30px;line-height:1.2;color:${C.ink}">${text}</h1></td></tr>`;

const para = (html: string, top = 12): string =>
  `<tr><td class="px" style="padding:${top}px 40px 0"><p style="margin:0;font-family:${BODY};font-size:16px;line-height:1.6;color:${C.body}">${html}</p></td></tr>`;

const closing = (html: string): string =>
  `<tr><td class="px" style="padding:24px 40px 32px"><p style="margin:0;font-family:${BODY};font-size:15px;line-height:1.6;color:${C.body}">${html}</p></td></tr>`;

// Rows are [label, value], both already escaped
function summary(rows: [string, string][], total?: [string, string]): string {
  const cell = (i: number) => (i ? `border-top:1px solid ${C.line};` : '');
  const body = rows.map(([label, value], i) => `<tr>
      <td style="padding:13px 0;${cell(i)}font-family:${BODY};font-size:15px;color:${C.muted};vertical-align:top;${label.length > 16 ? 'width:45%;' : 'white-space:nowrap;'}">${label}</td>
      <td align="right" style="padding:13px 0 13px 16px;${cell(i)}font-family:${BODY};font-size:15px;font-weight:700;color:${C.ink};vertical-align:top;${/\s/.test(value) ? '' : 'white-space:nowrap;'}">${value}</td>
    </tr>`).join('');
  const foot = total ? `<tr>
      <td style="padding:16px 0 2px;border-top:2px solid rgba(0,0,0,0.14);font-family:${BODY};font-size:15px;font-weight:700;color:${C.ink}">${total[0]}</td>
      <td align="right" style="padding:16px 0 2px 16px;border-top:2px solid rgba(0,0,0,0.14);font-family:${HEAD};font-weight:600;font-size:22px;color:${C.primary};white-space:nowrap">${total[1]}</td>
    </tr>` : '';
  return `<tr><td class="px" style="padding:22px 40px 0">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.panel}" style="background:${C.panel};border-radius:16px"><tr><td class="panel" style="padding:8px 22px 14px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${body}${foot}</table>
    </td></tr></table>
  </td></tr>`;
}

type Tone = 'outline' | 'beige' | 'pink';
function box(title: string, html: string, tone: Tone = 'outline'): string {
  const bg = tone === 'beige' ? C.panel : tone === 'pink' ? C.pink : '#ffffff';
  const border = tone === 'outline' ? `border:1px solid ${C.line};` : '';
  return `<tr><td class="px" style="padding:16px 40px 0">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${bg}" style="background:${bg};border-radius:16px;${border}"><tr><td style="padding:18px 22px">
      ${title ? `<p style="margin:0 0 6px;font-family:${BODY};font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${C.primary}">${title}</p>` : ''}
      <div style="margin:0;font-family:${BODY};font-size:15px;line-height:1.6;color:${C.body}">${html}</div>
    </td></tr></table>
  </td></tr>`;
}

const muted = (html: string): string => `<span style="color:${C.muted}">${html}</span>`;
const gap = (px: number): string => `<div style="height:${px}px;line-height:${px}px;font-size:0">&nbsp;</div>`;

// Address with the landmark on its own labelled line
function addressHtml(address: Address | null | undefined): string | null {
  const a = addressParts(address);
  if (!a) return null;
  return [
    a.street ? esc(a.street) : '',
    a.landmark ? `${muted('Nearest landmark:')} ${esc(a.landmark)}` : ''
  ].filter(Boolean).join('<br/>');
}
function addressText(address: Address | null | undefined): string[] {
  const a = addressParts(address);
  if (!a) return [];
  return [a.street, a.landmark ? `Nearest landmark: ${a.landmark}` : ''].filter(Boolean);
}

// ----- Alert parts (shared mailbox)

function alertHeader(kind: string, meta: string, big: string, sub?: string): string {
  return `<tr><td class="px" style="padding:22px 40px 0">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="vertical-align:middle"><img src="${IMG}/logo.png" width="52" alt="Tech Girls Squad" style="display:block;border:0;width:52px;height:auto;font-family:${HEAD};font-size:14px;color:${C.primary}"></td>
      <td align="right" style="vertical-align:middle"><span style="display:inline-block;padding:6px 14px;border-radius:999px;background:${C.primary};color:#ffffff;font-family:${BODY};font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase">${kind}</span></td>
    </tr></table>
  </td></tr>
  <tr><td class="px" style="padding:18px 40px 0">
    <p style="margin:0;font-family:${BODY};font-size:13px;color:${C.muted}">${meta}</p>
    <p style="margin:4px 0 0;font-family:${HEAD};font-weight:600;font-size:32px;line-height:1.15;color:${C.ink}">${big}</p>
    ${sub ? `<p style="margin:6px 0 0;font-family:${BODY};font-size:16px;font-weight:700;color:${C.primary}">${sub}</p>` : ''}
  </td></tr>`;
}

// Stacked label / value pairs; values already escaped. Empty values are skipped.
function fields(rows: [string, string | null | undefined][]): string {
  return rows
    .filter((r): r is [string, string] => Boolean(r[1]))
    .map(([label, value]) => `${muted(label)}<br/><span style="color:${C.ink};font-weight:600">${value}</span>`)
    .join(gap(8));
}

const replyNote = (who: string): string =>
  `${gap(12)}<span style="font-size:13px;color:${C.muted}">Reply to this email to reach the ${who}.</span>`;

const endSpace = `<tr><td style="padding:28px 0 0;font-size:0;line-height:0">&nbsp;</td></tr>`;

const mailto = (email: string): string =>
  `<a href="mailto:${esc(email)}" style="color:${C.primary}">${esc(email)}</a>`;
const tel = (phone: string | null | undefined): string | null =>
  phone ? `<a href="tel:${esc(String(phone).replace(/[^\d+]/g, ''))}" style="color:${C.ink};text-decoration:none">${esc(phone)}</a>` : null;

// Plain-text version: lines, with blank lines kept as paragraph breaks
// P marks a paragraph break; empty or missing values are dropped
const P = '\n';
const textOf = (lines: (string | false | null | undefined | 0)[]): string =>
  lines.filter((l): l is string => typeof l === 'string' && l !== '').join('\n').replace(/\n{3,}/g, '\n\n').trim() +
  '\n\n--\nTech Girls Squad\nAn initiative of Tech4Dev, delivered through Women Techsters\n';

// ---------- Emails ----------

// 1. Order confirmation (customer)
export async function sendOrderConfirmation(params: {
  to: string;
  fullName?: string;
  reference: string;
  copiesForMe?: number;
  copiesToGift?: number;
  amount: number;
  address?: Address | null;
  recipient?: Recipient | null;
}) {
  const { to, fullName, reference, copiesForMe = 0, copiesToGift = 0, amount, address, recipient } = params;
  const hasPersonal = copiesForMe > 0;
  const hasGift = copiesToGift > 0;
  const forRecipient = hasPersonal && recipient ? recipient : null;
  const addr = addressHtml(address);
  const copiesLabel = forRecipient ? `Copies for ${forRecipient.fullName}` : 'Copies for you';
  const giftNote = "Your gifted copies will be placed with girls or school libraries that wouldn't otherwise have access. Thank you for that.";
  const recipientNote = forRecipient
    ? `We'll call ${firstName(forRecipient.fullName)} on the number you gave us to arrange delivery.${forRecipient.email ? ' We\'ve also emailed them to say a gift from you is on its way.' : ''}`
    : '';

  const rows: [string, string][] = [['Reference', esc(reference)]];
  if (hasPersonal) {
    rows.push([esc(copiesLabel), esc(copiesForMe)]);
    rows.push(['Dispatch', `Within ${esc(DISPATCH_DAYS)} working days`]);
  }
  if (hasGift) {
    rows.push(['Gifted copies', esc(copiesToGift)]);
    rows.push(['Beneficiaries', 'Girls or school libraries in need']);
  }

  const deliveryBox = hasPersonal
    ? box(
        forRecipient ? `Delivering to ${esc(forRecipient.fullName)}` : 'Delivering to',
        (addr || "We'll be in touch to confirm your delivery address.") +
          (recipientNote ? `${gap(8)}${muted(esc(recipientNote))}` : '')
      )
    : '';

  const preheader = [
    `Reference ${reference}`,
    hasPersonal ? `${copiesForMe} ${copyWord(copiesForMe)} on the way${forRecipient ? ` to ${forRecipient.fullName}` : ''}` : '',
    hasGift ? `${copiesToGift} gifted` : ''
  ].filter(Boolean).join(' · ');

  const html = layout({
    title: 'Your Tech Girls Squad order is confirmed',
    preheader,
    hero: hasPersonal ? 'order' : 'gift',
    body:
      heading('Thank you for your order!') +
      para(`Hi ${esc(firstName(fullName))}, your payment has gone through. Here are your order details.`) +
      summary(rows, ['Total paid', `₦${esc(naira(amount))}`]) +
      deliveryBox +
      (hasGift ? box('Your gift', esc(giftNote), 'pink') : '') +
      closing('Any questions, just reply to this email.<br/>Thank you for helping more girls see themselves in technology.')
  });

  const text = textOf([
    `Hi ${firstName(fullName)},`,
    P,
    'Thank you for your order! Your payment has gone through. Here are your order details.',
    P,
    `Reference: ${reference}`,
    hasPersonal && `${copiesLabel}: ${copiesForMe}`,
    hasPersonal && `Dispatch: Within ${DISPATCH_DAYS} working days`,
    hasGift && `Gifted copies: ${copiesToGift}`,
    hasGift && 'Beneficiaries: Girls or school libraries in need',
    `Total paid: ₦${naira(amount)}`,
    hasPersonal && P,
    hasPersonal && (forRecipient ? `Delivering to ${forRecipient.fullName}:` : 'Delivering to:'),
    ...(hasPersonal ? (addressText(address).length ? addressText(address) : ["We'll be in touch to confirm your delivery address."]) : []),
    hasPersonal && recipientNote,
    hasGift && P,
    hasGift && giftNote,
    P,
    'Any questions, just reply to this email.',
    'Thank you for helping more girls see themselves in technology.'
  ]);

  return getResend().emails.send({
    from: FROM,
    to,
    replyTo: ALERTS,
    subject: 'Your Tech Girls Squad order is confirmed',
    html,
    text
  });
}

// 2. Donation confirmation (customer)
export async function sendDonationConfirmation(params: {
  to: string;
  fullName?: string;
  reference: string;
  amount: number;
}) {
  const { to, fullName, reference, amount } = params;
  const support = "Your support helps us write the next volume and put it in more girls' hands.";

  const html = layout({
    title: 'Thank you for backing the next volume',
    preheader: `Reference ${reference} · ₦${naira(amount)} received`,
    hero: 'donation',
    body:
      heading('Thank you for backing the next volume!') +
      para(`Hi ${esc(firstName(fullName))}, thank you for your donation.`) +
      summary([['Reference', esc(reference)]], ['Amount', `₦${esc(naira(amount))}`]) +
      para(esc(support), 22) +
      closing('Any questions, just reply to this email.')
  });

  const text = textOf([
    `Hi ${firstName(fullName)},`,
    P,
    'Thank you for backing the next volume! Thank you for your donation.',
    P,
    `Reference: ${reference}`,
    `Amount: ₦${naira(amount)}`,
    P,
    support,
    P,
    'Any questions, just reply to this email.'
  ]);

  return getResend().emails.send({
    from: FROM,
    to,
    replyTo: ALERTS,
    subject: 'Thank you for backing the next volume',
    html,
    text
  });
}

// 3. Order alert (internal)
export async function sendOrderAlert(params: {
  reference: string;
  copiesForMe?: number;
  copiesToGift?: number;
  amount: number;
  fullName?: string;
  email: string;
  phone?: string | null;
  address?: Address | null;
  recipient?: Recipient | null;
  date?: Date;
}) {
  const {
    reference, copiesForMe = 0, copiesToGift = 0, amount, fullName, email, phone, address, recipient, date = new Date()
  } = params;
  const hasPersonal = copiesForMe > 0;
  const hasGift = copiesToGift > 0;
  const forRecipient = hasPersonal && recipient ? recipient : null;
  const a = addressParts(address);

  // Who the posted copies go to: the person the buyer named, or the buyer
  const deliverName = forRecipient ? forRecipient.fullName : fullName;
  const deliverPhone = forRecipient ? forRecipient.phone : phone;
  const deliverBox = hasPersonal
    ? box(
        forRecipient ? 'Deliver to &middot; a gift from the buyer' : 'Deliver to',
        fields([
          ['Name', esc(deliverName)],
          ['Phone', tel(deliverPhone)],
          ['Email', forRecipient?.email ? esc(forRecipient.email) : null],
          ['Address', a?.street ? esc(a.street) : null],
          ['Nearest landmark', a?.landmark ? esc(a.landmark) : null]
        ]),
        'beige'
      )
    : '';
  const giftBox = hasGift
    ? box('To gift', `${esc(copiesToGift)} ${copyWord(copiesToGift)} to place with girls or school libraries in need.`, 'pink')
    : '';
  const paidBy = box(
    'Paid by',
    fields([
      ['Name', esc(fullName)],
      ['Email', mailto(email)],
      ['Phone', forRecipient ? tel(phone) : null]
    ]) + replyNote('buyer')
  );

  const sub = `${copiesForMe} to post · ${copiesToGift} to gift`;
  const html = layout({
    alert: true,
    title: 'New order',
    preheader: `${sub}${forRecipient ? ` · deliver to ${forRecipient.fullName}` : ''}`,
    body:
      alertHeader('New order', `${esc(reference)} · ${esc(formatDate(date))}`, `₦${esc(naira(amount))}`, esc(sub)) +
      deliverBox +
      giftBox +
      paidBy +
      endSpace
  });

  const text = textOf([
    `New order ${reference}`,
    `Date: ${formatDate(date)}`,
    `Total paid: ₦${naira(amount)}`,
    `Copies to post: ${copiesForMe}${forRecipient ? ' (a gift for someone the buyer knows)' : ''}`,
    `Copies to gift: ${copiesToGift}`,
    hasPersonal && P,
    hasPersonal && 'DELIVER TO',
    hasPersonal && `Name: ${deliverName ?? ''}`,
    hasPersonal && deliverPhone && `Phone: ${deliverPhone}`,
    forRecipient?.email && `Email: ${forRecipient.email}`,
    hasPersonal && a?.street && `Address: ${a.street}`,
    hasPersonal && a?.landmark && `Nearest landmark: ${a.landmark}`,
    P,
    'PAID BY',
    `Name: ${fullName ?? ''}`,
    `Email: ${email}`,
    forRecipient && phone && `Phone: ${phone}`,
    P,
    'Reply to this email to reach the buyer.'
  ]);

  return getResend().emails.send({
    from: FROM,
    to: ALERTS,
    replyTo: email,
    subject: forRecipient
      ? `New order ${plain(reference)} · ${plain(copiesForMe)} to post, ${plain(copiesToGift)} to gift · deliver to ${plain(forRecipient.fullName)}`
      : `New order ${plain(reference)} · ${plain(copiesForMe)} to post, ${plain(copiesToGift)} to gift`,
    html,
    text
  });
}

// 4. Donation alert (internal)
export async function sendDonationAlert(params: {
  reference: string;
  amount: number;
  fullName?: string;
  email: string;
  date?: Date;
}) {
  const { reference, amount, fullName, email, date = new Date() } = params;

  const html = layout({
    alert: true,
    title: 'New donation',
    preheader: `₦${naira(amount)} from ${plain(fullName) || email}`,
    body:
      alertHeader('New donation', `${esc(reference)} · ${esc(formatDate(date))}`, `₦${esc(naira(amount))}`) +
      box('Donor', fields([['Name', esc(fullName)], ['Email', mailto(email)]]) + replyNote('donor')) +
      endSpace
  });

  const text = textOf([
    `New donation ${reference}`,
    `Date: ${formatDate(date)}`,
    `Amount: ₦${naira(amount)}`,
    P,
    'DONOR',
    `Name: ${fullName ?? ''}`,
    `Email: ${email}`,
    P,
    'Reply to this email to reach the donor.'
  ]);

  return getResend().emails.send({
    from: FROM,
    to: ALERTS,
    replyTo: email,
    subject: `New donation ${plain(reference)} · ₦${naira(amount)}`,
    html,
    text
  });
}

// 5. School enquiry (internal)
export async function sendSchoolEnquiry(params: {
  schoolName?: string;
  contactPerson?: string;
  role?: string;
  email: string;
  phone?: string;
  numberOfCopies: number | string;
  deliveryAddress?: string;
  message?: string | null;
  date?: Date;
}) {
  const {
    schoolName, contactPerson, role, email, phone, numberOfCopies, deliveryAddress, message, date = new Date()
  } = params;
  const sub = `${numberOfCopies} ${copyWord(numberOfCopies)} requested`;

  const html = layout({
    alert: true,
    title: 'New school order enquiry',
    preheader: `${plain(schoolName)} · ${sub}`,
    body:
      alertHeader('School enquiry', `Received ${esc(formatDate(date))}`, esc(schoolName), esc(sub)) +
      (deliveryAddress ? box("School's delivery address", escLines(deliveryAddress), 'beige') : '') +
      box(
        'Contact',
        fields([
          ['Name', esc(contactPerson)],
          ['Role', role ? esc(role) : null],
          ['Email', mailto(email)],
          ['Phone', tel(phone)]
        ]) + replyNote('school')
      ) +
      (message ? box('Message', escLines(message)) : '') +
      endSpace
  });

  const text = textOf([
    `New school order enquiry: ${schoolName ?? ''}`,
    `Received: ${formatDate(date)}`,
    `Copies requested: ${numberOfCopies}`,
    P,
    "SCHOOL'S DELIVERY ADDRESS",
    deliveryAddress ?? '',
    P,
    'CONTACT',
    `Name: ${contactPerson ?? ''}`,
    role && `Role: ${role}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    message && P,
    message && 'MESSAGE',
    message && message,
    P,
    'Reply to this email to reach the school.'
  ]);

  return getResend().emails.send({
    from: FROM,
    to: ALERTS,
    replyTo: email,
    subject: `New school order enquiry · ${plain(schoolName)}`,
    html,
    text
  });
}

// 6. Partner enquiry (internal)
export async function sendPartnerEnquiry(params: {
  fullName?: string;
  organisation?: string | null;
  email: string;
  phone?: string;
  stateOrRegion?: string | null;
  country?: string;
  message?: string;
  date?: Date;
}) {
  const {
    fullName, organisation, email, phone, stateOrRegion, country, message, date = new Date()
  } = params;
  const org = organisation && String(organisation).trim() ? String(organisation).trim() : '';
  const subjectLabel = org || fullName;
  const location = [stateOrRegion, country].map((p) => String(p ?? '').trim()).filter(Boolean).join(', ');

  const html = layout({
    alert: true,
    title: 'New partnership enquiry',
    preheader: `${plain(subjectLabel)}${location ? ` · ${location}` : ''}`,
    body:
      alertHeader('Partner enquiry', `Received ${esc(formatDate(date))}`, esc(subjectLabel), location ? esc(location) : undefined) +
      box(
        'Contact',
        fields([
          ['Name', esc(fullName)],
          ['Organisation', org ? esc(org) : null],
          ['Email', mailto(email)],
          ['Phone', tel(phone)],
          ['Location', location ? esc(location) : null]
        ]) + replyNote('sender'),
        'beige'
      ) +
      (message ? box('Message', escLines(message)) : '') +
      endSpace
  });

  const text = textOf([
    `New partnership enquiry: ${subjectLabel ?? ''}`,
    `Received: ${formatDate(date)}`,
    P,
    'CONTACT',
    `Name: ${fullName ?? ''}`,
    org && `Organisation: ${org}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    location && `Location: ${location}`,
    message && P,
    message && 'MESSAGE',
    message && message,
    P,
    'Reply to this email to reach the sender.'
  ]);

  return getResend().emails.send({
    from: FROM,
    to: ALERTS,
    replyTo: email,
    subject: `New partnership enquiry · ${plain(subjectLabel)}`,
    html,
    text
  });
}

// 8. School enquiry confirmation (enquirer)
export async function sendSchoolEnquiryConfirmation(params: {
  to: string;
  contactPerson?: string;
  schoolName?: string;
  numberOfCopies: number | string;
}) {
  const { to, contactPerson, schoolName, numberOfCopies } = params;
  const next = 'Our team will be in touch to arrange the next steps.';

  const html = layout({
    title: "We've received your school order enquiry",
    preheader: `${plain(schoolName)} · ${numberOfCopies} ${copyWord(numberOfCopies)}`,
    hero: 'gift',
    body:
      heading("We've received your enquiry!") +
      para(`Hi ${esc(firstName(contactPerson))}, thank you for your interest in Tech Girls Squad for ${esc(schoolName)}.`) +
      summary([['School', esc(schoolName)], ['Copies requested', esc(numberOfCopies)]]) +
      para(esc(next), 22) +
      closing('Any questions, just reply to this email.')
  });

  const text = textOf([
    `Hi ${firstName(contactPerson)},`,
    P,
    `We've received your enquiry! Thank you for your interest in Tech Girls Squad for ${schoolName ?? ''}.`,
    P,
    `School: ${schoolName ?? ''}`,
    `Copies requested: ${numberOfCopies}`,
    P,
    next,
    P,
    'Any questions, just reply to this email.'
  ]);

  return getResend().emails.send({
    from: FROM,
    to,
    replyTo: ALERTS,
    subject: "We've received your school order enquiry",
    html,
    text
  });
}

// 9. Partnership enquiry confirmation (enquirer)
export async function sendPartnerEnquiryConfirmation(params: {
  to: string;
  fullName?: string;
}) {
  const { to, fullName } = params;
  const body1 = "Thank you for your interest in partnering with Tech Girls Squad. We've received your message, and our team will be in touch.";

  const html = layout({
    title: 'Thank you for reaching out to Tech Girls Squad',
    preheader: "We've received your message and will be in touch.",
    hero: 'donation',
    body:
      heading('Thank you for reaching out!') +
      para(`Hi ${esc(firstName(fullName))}, ${esc(body1.charAt(0).toLowerCase() + body1.slice(1))}`) +
      closing('Any questions in the meantime, just reply to this email.')
  });

  const text = textOf([
    `Hi ${firstName(fullName)},`,
    P,
    body1,
    P,
    'Any questions in the meantime, just reply to this email.'
  ]);

  return getResend().emails.send({
    from: FROM,
    to,
    replyTo: ALERTS,
    subject: 'Thank you for reaching out to Tech Girls Squad',
    html,
    text
  });
}

// 10. Gift notice (the person the buyer sent copies to, only if the buyer gave their email)
export async function sendRecipientNotice(params: {
  to: string;
  recipientName: string;
  buyerName?: string;
  copies: number;
}) {
  const { to, recipientName, buyerName, copies } = params;
  const from = String(buyerName ?? '').trim() || 'Someone';
  const word = copyWord(copies);
  const book = word === 'copy' ? 'book' : 'books';
  const intro = `${from} has sent you ${copies} ${word} of Tech Girls Squad, a storybook from Tech4Dev that introduces girls to the world of technology.`;
  const delivery = `Your ${book} will be dispatched within ${DISPATCH_DAYS} working days, and we'll call you to arrange delivery.`;

  const html = layout({
    title: `${plain(from)} has sent you ${Number(copies) === 1 ? 'a copy' : `${plain(copies)} copies`} of Tech Girls Squad`,
    preheader: `A gift from ${plain(from)} is on its way`,
    hero: 'order',
    body:
      heading('A gift is on its way to you!') +
      para(`Hi ${esc(firstName(recipientName))}, ${esc(from)} has sent you ${esc(copies)} ${word} of <strong>Tech Girls Squad</strong>, a storybook from Tech4Dev that introduces girls to the world of technology.`) +
      summary([['From', esc(from)], ['Copies', esc(copies)], ['Dispatch', `Within ${esc(DISPATCH_DAYS)} working days`]]) +
      para("We'll call you to arrange delivery.", 22) +
      closing('Any questions, just reply to this email.')
  });

  const text = textOf([
    `Hi ${firstName(recipientName)},`,
    P,
    'A gift is on its way to you!',
    P,
    intro,
    P,
    delivery,
    P,
    'Any questions, just reply to this email.'
  ]);

  return getResend().emails.send({
    from: FROM,
    to,
    replyTo: ALERTS,
    subject: `${plain(from)} has sent you ${Number(copies) === 1 ? 'a copy' : `${plain(copies)} copies`} of Tech Girls Squad`,
    html,
    text
  });
}

// 7. Ops alert
export async function sendOpsAlert(params: { subject: string; body: string }) {
  const { subject, body } = params;
  const html = `
    <p style="color:#b00"><strong>⚠ ${esc(subject)}</strong></p>
    <pre style="background:#f6f6f6;padding:12px;border-radius:6px;white-space:pre-wrap">${esc(body)}</pre>
  `;
  return getResend().emails.send({
    from: FROM,
    to: ALERTS,
    subject: `[OPS] ${esc(subject)}`,
    html
  });
}
