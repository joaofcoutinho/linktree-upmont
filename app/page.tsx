"use client";

import { useState } from "react";
import Image from "next/image";

type Category = "Para Investir" | "Para Morar" | "Corretor" | "";

interface FormData {
  name: string;
  phone: string;
  email: string;
  category: Category;
}

const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=5527992970152&text=Ol%C3%A1%21+Vim+pelo+site+da+UpMont+e+tenho+interesse+em+conhecer+mais+sobre+os+empreendimentos.+Gostaria+de+receber+mais+informa%C3%A7%C3%B5es.&type=phone_number&app_absent=0";
const INSTAGRAM_URL = "https://www.instagram.com/upmontincorporadora/";

const CATEGORIES: Category[] = ["Para Investir", "Para Morar", "Corretor"];

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    category: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) newErrors.name = "Nome é obrigatório";
    if (form.phone.replace(/\D/g, "").length < 10)
      newErrors.phone = "Telefone inválido";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "E-mail inválido";
    if (!form.category) newErrors.category = "Selecione uma categoria";
    return newErrors;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    if (name === "phone") {
      setForm((prev) => ({ ...prev, phone: formatPhone(value) }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setLoading(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      // salva mesmo com erro de rede
    }
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* Background com blur */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: "url('/fundo.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: "blur(6px)",
          transform: "scale(1.05)",
        }}
      />
      {/* Overlay escuro */}
      <div className="absolute inset-0 -z-10 bg-black/65" />

      <div className="w-full max-w-sm flex flex-col items-center gap-6 animate-fade-in">

        {/* Logo */}
        <div className="mb-1">
          <Image
            src="/logo-upmont.png"
            alt="UpMont Incorporadora"
            width={180}
            height={90}
            priority
            className="object-contain drop-shadow-lg"
          />
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-bold text-white tracking-wide">
            UpMont Incorporadora
          </h1>
          <p className="text-[#c9a96e] text-sm mt-1">
            Construindo sonhos, valorizando vidas.
          </p>
        </div>

        {!submitted ? (
          /* ---- FORMULÁRIO ---- */
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full flex flex-col gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
          >
            <p className="text-white/60 text-sm text-center -mt-1 mb-1">
              Preencha seus dados para continuar
            </p>

            {/* Nome */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                Nome completo
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Seu nome"
                className={`w-full bg-white/10 border ${
                  errors.name ? "border-red-500" : "border-white/20"
                } rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#c9a96e] transition text-sm`}
              />
              {errors.name && (
                <span className="text-red-400 text-xs">{errors.name}</span>
              )}
            </div>

            {/* Telefone */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                Telefone / WhatsApp
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
                inputMode="numeric"
                className={`w-full bg-white/10 border ${
                  errors.phone ? "border-red-500" : "border-white/20"
                } rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#c9a96e] transition text-sm`}
              />
              {errors.phone && (
                <span className="text-red-400 text-xs">{errors.phone}</span>
              )}
            </div>

            {/* E-mail */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                className={`w-full bg-white/10 border ${
                  errors.email ? "border-red-500" : "border-white/20"
                } rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#c9a96e] transition text-sm`}
              />
              {errors.email && (
                <span className="text-red-400 text-xs">{errors.email}</span>
              )}
            </div>

            {/* Categoria */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                Categoria
              </label>
              <div className="flex flex-col gap-2">
                {CATEGORIES.map((cat) => (
                  <label
                    key={cat}
                    className={`flex items-center gap-3 cursor-pointer px-4 py-3 rounded-xl border transition-all ${
                      form.category === cat
                        ? "border-[#c9a96e] bg-[#c9a96e]/10 text-[#c9a96e]"
                        : "border-white/20 bg-white/5 text-white/70 hover:border-white/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={form.category === cat}
                      onChange={handleChange}
                      className="accent-[#c9a96e] w-4 h-4 shrink-0"
                    />
                    <span className="text-sm font-medium">{cat}</span>
                  </label>
                ))}
              </div>
              {errors.category && (
                <span className="text-red-400 text-xs">{errors.category}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full bg-[#c9a96e] hover:bg-[#a07840] active:scale-95 text-black font-bold py-3 rounded-xl transition-all duration-200 text-sm tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Enviando..." : "Continuar →"}
            </button>
          </form>
        ) : (
          /* ---- LINKS ---- */
          <div className="w-full flex flex-col gap-4 animate-fade-in">
            <p className="text-white/60 text-sm text-center">
              Olá,{" "}
              <span className="text-white font-semibold">
                {form.name.split(" ")[0]}
              </span>
              ! Escolha como quer nos contatar:
            </p>

            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 w-full bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/40 rounded-2xl px-5 py-4 transition-all duration-200 group"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366]/20 shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </span>
              <div className="flex flex-col">
                <span className="text-white font-semibold text-sm">WhatsApp</span>
                <span className="text-white/50 text-xs">Fale com um consultor</span>
              </div>
              <svg
                className="ml-auto text-white/30 group-hover:text-white/60 transition shrink-0"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 w-full bg-[#E1306C]/10 hover:bg-[#E1306C]/20 border border-[#E1306C]/40 rounded-2xl px-5 py-4 transition-all duration-200 group"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#E1306C]/20 shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24">
                  <defs>
                    <linearGradient id="ig" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f09433" />
                      <stop offset="25%" stopColor="#e6683c" />
                      <stop offset="50%" stopColor="#dc2743" />
                      <stop offset="75%" stopColor="#cc2366" />
                      <stop offset="100%" stopColor="#bc1888" />
                    </linearGradient>
                  </defs>
                  <path
                    fill="url(#ig)"
                    d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                  />
                </svg>
              </span>
              <div className="flex flex-col">
                <span className="text-white font-semibold text-sm">Instagram</span>
                <span className="text-white/50 text-xs">@upmontincorporadora</span>
              </div>
              <svg
                className="ml-auto text-white/30 group-hover:text-white/60 transition shrink-0"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>

            {/* Site (Em breve) */}
            <div className="flex items-center gap-4 w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 cursor-not-allowed opacity-60 select-none">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 shrink-0">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
                </svg>
              </span>
              <div className="flex flex-col">
                <span className="text-white font-semibold text-sm">Site Oficial</span>
                <span className="text-white/40 text-xs">Em produção...</span>
              </div>
              <span className="ml-auto text-xs text-[#c9a96e] bg-[#c9a96e]/10 border border-[#c9a96e]/30 px-2 py-1 rounded-full font-medium whitespace-nowrap">
                Em breve
              </span>
            </div>
          </div>
        )}

        <p className="text-white/20 text-xs mt-2">© 2025 UpMont Incorporadora</p>
      </div>
    </main>
  );
}
