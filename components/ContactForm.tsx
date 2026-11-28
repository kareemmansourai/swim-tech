"use client";

import { useState, type FormEvent } from "react";

const field =
  "w-full rounded-lg border-[1.5px] border-border bg-white px-4 text-base text-navy " +
  "outline-none focus:border-teal focus:ring-[3px] focus:ring-focus-ring";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: send the message (for example save it to Firestore or call an email service)
    console.log({ name, email, message });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="c-name" className="text-sm font-semibold">
          الاسم
        </label>
        <input
          id="c-name"
          type="text"
          placeholder="اكتبي اسمكِ"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={field + " h-[52px]"}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="c-email" className="text-sm font-semibold">
          البريد الإلكتروني
        </label>
        <input
          id="c-email"
          type="email"
          dir="ltr"
          placeholder="name@example.com"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={field + " h-[52px] text-left"}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="c-message" className="text-sm font-semibold">
          رسالتكِ
        </label>
        <textarea
          id="c-message"
          rows={5}
          placeholder="اكتبي رسالتكِ هنا"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={field + " resize-y px-4 py-3.5"}
        />
      </div>
      <button
        type="submit"
        className="h-[54px] cursor-pointer rounded-lg bg-teal text-[17px] font-bold text-white hover:bg-teal-deep"
      >
        إرسال الرسالة
      </button>
    </form>
  );
}
