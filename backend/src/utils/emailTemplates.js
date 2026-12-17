function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function emailLayout({ title, greeting, content, textContent }) {
  return {
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #0f172a;">
        <h1 style="margin: 0 0 20px; color: #4f46e5; font-size: 24px;">${title}</h1>
        <p style="margin: 0 0 16px;">${greeting}</p>
        ${content}
        <p style="margin: 24px 0 0; color: #64748b; font-size: 13px;">Event Management</p>
      </div>
    `,
    text: `${title}\n\n${greeting}\n\n${textContent}\n\nEvent Management`,
  };
}

export function renderOtpEmail({
  name,
  otp,
  expiresInMinutes = 10,
}) {
  if (!otp) throw new Error("An OTP is required to render the email");
  const safeName = escapeHtml(name || "there");
  const safeOtp = escapeHtml(otp);
  const minutes = Math.max(1, Math.floor(Number(expiresInMinutes) || 10));

  return {
    ...emailLayout({
      title: "Verify your email",
      greeting: `Hi ${safeName},`,
      content: `
        <p style="margin: 0 0 16px;">Use this one-time code to verify your email address:</p>
        <p style="margin: 0 0 16px; padding: 16px; border-radius: 12px; background: #f1f5f9; color: #312e81; font-size: 28px; font-weight: 700; letter-spacing: 8px; text-align: center;">${safeOtp}</p>
        <p style="margin: 0; color: #64748b; font-size: 14px;">This code expires in ${minutes} minutes. If you did not request it, you can ignore this email.</p>
      `,
      textContent: `Your verification code is ${otp}. It expires in ${minutes} minutes. If you did not request it, you can ignore this email.`,
    }),
  };
}

export function renderWelcomeEmail({ name }) {
  const safeName = escapeHtml(name || "there");

  return {
    ...emailLayout({
      title: "Welcome!",
      greeting: `Hi ${safeName},`,
      content: `
        <p style="margin: 0 0 16px;">Welcome to Event Management. Your account is ready to use.</p>
        <p style="margin: 0; color: #64748b; font-size: 14px;">You can now create and manage events from your dashboard.</p>
      `,
      textContent:
        "Welcome to Event Management. Your account is ready to use. You can now create and manage events from your dashboard.",
    }),
  };
}

export function renderRegistrationConfirmationEmail({
  attendeeName,
  eventName,
  eventDate,
  venue,
  registrationId,
  categoryName,
}) {
  const parsedDate = eventDate ? new Date(eventDate) : null;
  const dateStr =
    parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toLocaleDateString(undefined, {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "";
  const safeEventName = escapeHtml(eventName || "your event");
  const safeRegistrationId = escapeHtml(registrationId || "");
  const safeCategoryName = escapeHtml(categoryName);
  const safeDate = escapeHtml(dateStr);
  const safeVenue = escapeHtml(venue);

  return {
    ...emailLayout({
      title: "You're registered! 🎉",
      greeting: `Hi ${escapeHtml(attendeeName || "there")},`,
      content: `
        <p style="margin: 0 0 16px;">Your registration for <strong>${safeEventName}</strong> is confirmed.</p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr><td style="padding: 8px 0; color: #64748b;">Registration ID</td><td style="padding: 8px 0; font-weight: 600;">${safeRegistrationId}</td></tr>
          ${safeCategoryName ? `<tr><td style="padding: 8px 0; color: #64748b;">Ticket</td><td style="padding: 8px 0;">${safeCategoryName}</td></tr>` : ""}
          ${safeDate ? `<tr><td style="padding: 8px 0; color: #64748b;">Date</td><td style="padding: 8px 0;">${safeDate}</td></tr>` : ""}
          ${safeVenue ? `<tr><td style="padding: 8px 0; color: #64748b;">Venue</td><td style="padding: 8px 0;">${safeVenue}</td></tr>` : ""}
        </table>
        <p style="margin: 0; color: #64748b; font-size: 14px;">Please keep this email — you'll need your registration ID at the venue.</p>
        <p style="margin: 8px 0 0; color: #64748b; font-size: 14px;">See you there!</p>
      `,
      textContent: [
        `Your registration for ${eventName || "your event"} is confirmed.`,
        `Registration ID: ${registrationId || ""}`,
        categoryName && `Ticket: ${categoryName}`,
        dateStr && `Date: ${dateStr}`,
        venue && `Venue: ${venue}`,
        "Please keep this email — you'll need your registration ID at the venue.",
        "See you there!",
      ]
        .filter(Boolean)
        .join("\n"),
    }),
  };
}
