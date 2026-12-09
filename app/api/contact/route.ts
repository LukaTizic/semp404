import { NextResponse } from "next/server";

// Messages from the contact form are delivered here.
const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "lukatizic7@gmail.com";
// Resend's shared test sender works without a verified domain, as long as
// TO_EMAIL is the address the Resend account was created with.
const FROM_EMAIL =
	process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = {
	name: 100,
	email: 200,
	subject: 120,
	message: 5000,
};

function escapeHtml(value: string) {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
}

function clean(value: unknown) {
	return typeof value === "string" ? value.trim() : "";
}

export async function POST(req: Request) {
	let body: Record<string, unknown>;
	try {
		body = await req.json();
	} catch {
		return NextResponse.json({ error: "Invalid request." }, { status: 400 });
	}

	// Honeypot: real visitors never see or fill this field.
	if (clean(body.company)) {
		return NextResponse.json({ ok: true });
	}

	const name = clean(body.name);
	const email = clean(body.email);
	const subject = clean(body.subject);
	const message = clean(body.message);

	const errors: Record<string, string> = {};
	if (!name) errors.name = "Please enter your name.";
	else if (name.length > LIMITS.name) errors.name = "Name is too long.";

	if (!email) errors.email = "Please enter your email.";
	else if (email.length > LIMITS.email || !EMAIL_RE.test(email))
		errors.email = "Please enter a valid email address.";

	if (subject.length > LIMITS.subject) errors.subject = "Subject is too long.";

	if (message.length < 10)
		errors.message = "Please write a little more about what you need.";
	else if (message.length > LIMITS.message)
		errors.message = "Message is too long (5000 characters max).";

	if (Object.keys(errors).length > 0) {
		return NextResponse.json(
			{ error: "Please fix the highlighted fields.", fields: errors },
			{ status: 422 },
		);
	}

	const apiKey = process.env.RESEND_API_KEY;
	if (!apiKey) {
		console.error("[contact] RESEND_API_KEY is not set");
		return NextResponse.json(
			{ error: "Your message couldn't be sent right now." },
			{ status: 503 },
		);
	}

	const topic = subject || "New enquiry";
	const text = [
		`Name: ${name}`,
		`Email: ${email}`,
		`Subject: ${topic}`,
		"",
		message,
	].join("\n");

	const html = `
		<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:15px;line-height:1.6;color:#18181b">
			<p style="margin:0 0 16px;color:#71717a;font-size:13px">New message from your portfolio contact form</p>
			<table style="border-collapse:collapse;margin-bottom:16px">
				<tr><td style="padding:2px 16px 2px 0;color:#71717a">Name</td><td>${escapeHtml(name)}</td></tr>
				<tr><td style="padding:2px 16px 2px 0;color:#71717a">Email</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
				<tr><td style="padding:2px 16px 2px 0;color:#71717a">Subject</td><td>${escapeHtml(topic)}</td></tr>
			</table>
			<div style="white-space:pre-wrap;border-left:3px solid #e4e4e7;padding-left:12px">${escapeHtml(message)}</div>
			<p style="margin:24px 0 0;color:#71717a;font-size:13px">Hit reply to answer ${escapeHtml(name)} directly.</p>
		</div>`;

	try {
		const res = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${apiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				from: FROM_EMAIL,
				to: [TO_EMAIL],
				reply_to: email,
				subject: `Portfolio: ${topic} — ${name}`.slice(0, 200),
				text,
				html,
			}),
		});

		if (!res.ok) {
			console.error("[contact] Resend error", res.status, await res.text());
			return NextResponse.json(
				{ error: "Your message couldn't be sent." },
				{ status: 502 },
			);
		}
	} catch (err) {
		console.error("[contact] Request to Resend failed", err);
		return NextResponse.json(
			{ error: "Your message couldn't be sent." },
			{ status: 502 },
		);
	}

	return NextResponse.json({ ok: true });
}
