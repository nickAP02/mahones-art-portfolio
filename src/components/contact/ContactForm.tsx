"use client";

import { useState, FormEvent } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Commande / Illustration");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#181512]/15 bg-white p-8">
        <p className="text-sm font-medium text-[#B8621B]">Message préparé</p>
        <h2 className="mt-2 font-serif text-2xl font-semibold">
          Merci {name}, votre demande a bien été prise en compte.
        </h2>
        <p className="mt-3 text-sm text-[#5c534a]">
          Vous pouvez relier ce formulaire à une Server Action, à un route
          handler Next.js ou à un service d&apos;envoi d&apos;e-mails (Resend,
          Formspree, etc.) pour réceptionner les messages directement.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-6 rounded-full border border-[#181512]/25 px-5 py-2.5 text-sm font-medium"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-[#181512]/15 bg-white p-8"
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Nom complet
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Votre nom"
          className="mt-2 w-full rounded-lg border border-[#181512]/20 px-4 py-2.5 text-sm outline-none focus:border-[#B8621B]"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Adresse e-mail
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="vous@exemple.com"
          className="mt-2 w-full rounded-lg border border-[#181512]/20 px-4 py-2.5 text-sm outline-none focus:border-[#B8621B]"
        />
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium">
          Objet de la demande
        </label>
        <select
          id="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-2 w-full rounded-lg border border-[#181512]/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B8621B]"
        >
          <option value="Commande / Illustration">Commande / Illustration</option>
          <option value="Exposition / Édition">Exposition / Édition</option>
          <option value="Collaboration">Collaboration</option>
          <option value="Autre demande">Autre demande</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Décrivez votre projet, vos délais ou votre question..."
          className="mt-2 w-full rounded-lg border border-[#181512]/20 px-4 py-2.5 text-sm outline-none focus:border-[#B8621B]"
        />
      </div>

      <button
        type="submit"
        className="rounded-full bg-[#181512] px-6 py-3 text-sm font-medium text-[#faf8f5] transition hover:opacity-90"
      >
        Envoyer le message
      </button>
    </form>
  );
}