"use client";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import React, { useState } from "react";
import { EMAIL as CONTACT_EMAIL } from "../data/site";

const MESSAGE_MAX = 5000;

const topics = [
	"Freelance project",
	"Website redesign",
	"Something else",
];

type Status = "idle" | "sending" | "sent" | "error";
type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

// .field lives in app/semp.css; aria-invalid turns its border error red.
function fieldClass(_error?: string) {
	return "field";
}

export function ContactForm() {
	const [status, setStatus] = useState<Status>("idle");
	const [error, setError] = useState("");
	const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
	const [form, setForm] = useState({
		name: "",
		email: "",
		subject: topics[0],
		message: "",
		company: "",
	});

	function update(
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
	) {
		const { name, value } = e.target;
		setForm((f) => ({ ...f, [name]: value }));
		if (fieldErrors[name as keyof FieldErrors]) {
			setFieldErrors((fe) => ({ ...fe, [name]: undefined }));
		}
	}

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setStatus("sending");
		setError("");
		setFieldErrors({});

		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(form),
			});
			const data = await res.json().catch(() => ({}));

			if (!res.ok) {
				setFieldErrors(data.fields ?? {});
				setError(data.error ?? "Your message couldn't be sent.");
				setStatus("error");
				return;
			}
			setStatus("sent");
		} catch {
			setError("Your message couldn't be sent.");
			setStatus("error");
		}
	}

	if (status === "sent") {
		return (
			<div
				role="status"
				className="flex flex-col items-center justify-center px-4 py-16 text-center animate-fade-up lg:flex-1"
			>
				<span className="flex items-center justify-center w-14 h-14 mb-6 border rounded-full border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
					<CheckCircle2 size={26} />
				</span>
				<h2 className="text-2xl font-display text-zinc-100">Message sent</h2>
				<p className="max-w-sm mt-3 text-zinc-400">
					Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}. I&apos;ll get
					back to you at{" "}
					<span className="text-zinc-200">{form.email}</span> as soon as I can.
				</p>
				<button
					type="button"
					onClick={() => {
						setForm({ name: "", email: "", subject: topics[0], message: "", company: "" });
						setStatus("idle");
					}}
					className="mt-8 text-sm duration-200 text-zinc-400 underline underline-offset-4 hover:text-zinc-100"
				>
					Send another message
				</button>
			</div>
		);
	}

	const sending = status === "sending";

	return (
		<form onSubmit={onSubmit} className="relative space-y-5 lg:flex lg:flex-1 lg:flex-col">
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<div>
					<label htmlFor="name" className="block mb-2 text-sm text-zinc-300 font-medium">
						Name
					</label>
					<input
						id="name"
						name="name"
						type="text"
						autoComplete="name"
						required
						maxLength={100}
						value={form.name}
						onChange={update}
						placeholder="Your name"
						aria-invalid={!!fieldErrors.name}
						aria-describedby={fieldErrors.name ? "name-error" : undefined}
						className={fieldClass(fieldErrors.name)}
					/>
					{fieldErrors.name && (
						<p id="name-error" className="mt-1.5 text-xs text-[#ff6b7a]">
							{fieldErrors.name}
						</p>
					)}
				</div>
				<div>
					<label htmlFor="email" className="block mb-2 text-sm text-zinc-300 font-medium">
						Email
					</label>
					<input
						id="email"
						name="email"
						type="email"
						autoComplete="email"
						required
						maxLength={200}
						value={form.email}
						onChange={update}
						placeholder="you@company.com"
						aria-invalid={!!fieldErrors.email}
						aria-describedby={fieldErrors.email ? "email-error" : undefined}
						className={fieldClass(fieldErrors.email)}
					/>
					{fieldErrors.email && (
						<p id="email-error" className="mt-1.5 text-xs text-[#ff6b7a]">
							{fieldErrors.email}
						</p>
					)}
				</div>
			</div>

			<div>
				<label htmlFor="subject" className="block mb-2 text-sm text-zinc-300 font-medium">
					What&apos;s it about?
				</label>
				<select
					id="subject"
					name="subject"
					value={form.subject}
					onChange={update}
					className="field field-select"
				>
					{topics.map((t) => (
						<option key={t} value={t} className="bg-zinc-900">
							{t}
						</option>
					))}
				</select>
			</div>

			<div className="lg:flex lg:flex-1 lg:flex-col">
				<div className="flex items-baseline justify-between mb-2">
					<label htmlFor="message" className="text-sm text-zinc-300 font-medium">
						Message
					</label>
					<span className="text-xs tabular-nums text-zinc-600">
						{form.message.length}/{MESSAGE_MAX}
					</span>
				</div>
				<textarea
					id="message"
					name="message"
					required
					minLength={10}
					maxLength={MESSAGE_MAX}
					rows={6}
					value={form.message}
					onChange={update}
					placeholder="Tell me about your project, timeline and budget."
					aria-invalid={!!fieldErrors.message}
					aria-describedby={fieldErrors.message ? "message-error" : undefined}
					className={`${fieldClass(fieldErrors.message)} resize-y min-h-[140px] lg:flex-1 lg:resize-none`}
				/>
				{fieldErrors.message && (
					<p id="message-error" className="mt-1.5 text-xs text-[#ff6b7a]">
						{fieldErrors.message}
					</p>
				)}
			</div>

			{/* Honeypot: hidden from people, bots tend to fill it in */}
			<div aria-hidden="true" className="absolute w-px h-px overflow-hidden -left-[9999px]">
				<label htmlFor="company">Company</label>
				<input
					id="company"
					name="company"
					type="text"
					tabIndex={-1}
					autoComplete="off"
					value={form.company}
					onChange={update}
				/>
			</div>

			<div aria-live="polite">
				{status === "error" && (
					<div className="px-4 py-3 text-sm border rounded-lg border-[#ff3b4e]/30 bg-[#ff3b4e]/10 text-red-100">
						{error} You can also email me directly at{" "}
						<a
							href={`mailto:${CONTACT_EMAIL}`}
							className="font-medium text-white underline underline-offset-4"
						>
							{CONTACT_EMAIL}
						</a>
						.
					</div>
				)}
			</div>

			<div className="flex flex-col-reverse items-start gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-xs text-zinc-500">
					Your details are only used to reply to you.
				</p>
				<button
					type="submit"
					disabled={sending}
					className="b w w-full sm:w-auto"
				>
					{sending ? (
						<>
							<Loader2 size={16} className="animate-spin" />
							Sending…
						</>
					) : (
						<>
							Send message
							<Send size={15} className="nudge" />
						</>
					)}
				</button>
			</div>
		</form>
	);
}
