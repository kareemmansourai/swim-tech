"use client";

import { useState, type FormEvent } from "react";

const field =
  "w-full rounded-2xl border-[1.5px] border-ice-line bg-white px-4 text-base text-royal-navy " +
  "outline-none focus:border-royal focus:ring-[3px] focus:ring-sky";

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
    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-2">
        <label htmlFor="c-name" className="text-sm font-bold">الاسم</label>
        <input id="c-name" type="text" placeholder="اكتبي اسمكِ" autoComplete="name" required
          value={name} onChange={(e) => setName(e.target.value)} className={field + " h-[54px]"} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="c-email" className="text-sm font-bold">البريد الإلكتروني</label>
        <input id="c-email" type="email" dir="ltr" placeholder="name@example.com" autoComplete="email" required
          value={email} onChange={(e) => setEmail(e.target.value)} className={field + " h-[54px] text-left"} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="c-message" className="text-sm font-bold">رسالتكِ</label>
        <textarea id="c-message" rows={4} placeholder="اكتبي رسالتكِ هنا" required
          value={message} onChange={(e) => setMessage(e.target.value)} className={field + " resize-y px-4 py-3.5"} />
      </div>
      <button type="submit" className="h-[54px] cursor-pointer rounded-full bg-royal-navy text-base font-bold text-white hover:bg-royal">
        إرسال الرسالة
      </button>
    </form>
  );
}
