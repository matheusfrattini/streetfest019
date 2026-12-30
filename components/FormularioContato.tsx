"use client";

import IconeWhatsapp from "@/components/IconeWhatsapp";



import { useState, type FormEvent } from "react";

type DadosContato = { nome: string; email: string; telefone: string; mensagem: string };
type Estado = "inicial" | "invalido" | "enviando" | "registrado" | "nao-configurado" | "erro";
const endpoint = process.env.NEXT_PUBLIC_CONTATO_SCRIPT_URL?.trim() ?? "";

export default function FormularioContato() {
  const [estado, setEstado] = useState<Estado>("inicial");
  const [mensagemPronta, setMensagemPronta] = useState("");

  async function preparar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const dados: DadosContato = {
      nome: String(form.get("nome") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      telefone: String(form.get("telefone") ?? "").trim(),
      mensagem: String(form.get("mensagem") ?? "").trim(),
    };
    if (Object.values(dados).some(valor => !valor)) { setEstado("invalido"); return; }
    const texto = `Olá, Street Fest 019!\n\nNome: ${dados.nome}\nE-mail: ${dados.email}\nTelefone: ${dados.telefone}\n\nMensagem: ${dados.mensagem}`;
    setMensagemPronta(texto);
    if (!endpoint) { setEstado("nao-configurado"); return; }

    setEstado("enviando");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      const resposta = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify(dados),
        signal: controller.signal,
      });
      if (!resposta.ok) throw new Error("Falha no registro");
      const resultado: { ok?: boolean } = await resposta.json();
      if (resultado.ok !== true) throw new Error("Registro não confirmado");
      setEstado("registrado");
    } catch {
      setEstado("erro");
    } finally {
      window.clearTimeout(timeout);
    }
  }

  return <form className="contato-form" onSubmit={preparar} onChange={() => { if (estado !== "enviando") { setEstado("inicial"); setMensagemPronta(""); } }}>
    <fieldset className="contato-campos" disabled={estado === "enviando"}>
      <label>Nome completo<input name="nome" autoComplete="name" required maxLength={160} /></label>
      <label>E-mail<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Telefone<input name="telefone" type="tel" autoComplete="tel" required maxLength={40} /></label>
      <label className="contato-campo-mensagem">Mensagem ou motivo do contato<textarea name="mensagem" rows={5} required maxLength={4000} /></label>
    </fieldset>
    <p className="contato-aviso">{endpoint ? "Ao preparar a mensagem, seus dados serão enviados à equipe para registro." : "O registro na planilha ainda não está disponível. Você pode preparar e enviar sua mensagem pelo WhatsApp."}</p>
    <button className="btn btn-primary contato-preparar" type="submit" disabled={estado === "enviando"}><span>{estado === "enviando" ? "Preparando…" : estado === "erro" ? "Tentar registrar novamente" : "Preparar mensagem"}</span></button>
    <div className="contato-resultado" role="status" aria-live="polite">
      {estado === "invalido" && <p>Preencha todos os campos para preparar a mensagem.</p>}
      {estado === "registrado" && <p>Dados registrados. Abra o WhatsApp e confirme o envio da mensagem.</p>}
      {estado === "nao-configurado" && <p>A planilha ainda não está configurada. Abra o WhatsApp e confirme o envio da mensagem.</p>}
      {estado === "erro" && <p>Não foi possível confirmar o registro na planilha. Você pode tentar novamente ou continuar pelo WhatsApp.</p>}
    </div>
    {mensagemPronta && estado !== "enviando" && <a className="btn btn-ghost contato-whatsapp btn-whatsapp" href={`https://wa.me/5519991206704?text=${encodeURIComponent(mensagemPronta)}`} target="_blank" rel="noopener noreferrer"><span><IconeWhatsapp />Abrir WhatsApp</span></a>}
  </form>;
}
