"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import PillButton from "./PillButton"
import { FASES, TRAVAS, tagDa } from "@/content/founders"
import styles from "./FoundersForm.module.css"

/**
 * O formulário da /founders (30/11/2026), recriado do Clube do Bond com as
 * peças do site: o campo de fio do ContactForm, as pílulas de escolha e o
 * PillButton. Envia pra /api/founders, que grava um contato no Resend com
 * a tag da fase. Nada de e-mail de confirmação: quem responde é o Rodrigo.
 */

const INSTAGRAM = "https://www.instagram.com/falabondioli/"
const YOUTUBE = "https://www.youtube.com/@falabondioli"
const EMAIL = "hello@rodrigobondioli.com"
const PARECE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type Estado = "livre" | "enviando" | "ok" | "falhou"
type Erros = { email?: string; fase?: string; consentimento?: string }

/* De onde a pessoa veio: o link da bio pode levar ?origem=instagram (ou
   youtube); sem ele, o utm_source e, por último, o site que mandou. Quem
   decide o rótulo final é o servidor. */
function lerOrigem() {
  const p = new URLSearchParams(window.location.search)
  return {
    origem: p.get("origem") || "",
    utm_source: p.get("utm_source") || "",
    utm_medium: p.get("utm_medium") || "",
    utm_campaign: p.get("utm_campaign") || "",
    referrer: document.referrer || "",
  }
}

export default function FoundersForm() {
  const [estado, setEstado] = useState<Estado>("livre")
  const [erros, setErros] = useState<Erros>({})
  const [email, setEmail] = useState("")
  const [fase, setFase] = useState("")
  const [travas, setTravas] = useState<string[]>([])
  const [aceite, setAceite] = useState(false)
  const [armadilha, setArmadilha] = useState("")
  const origem = useRef<ReturnType<typeof lerOrigem> | null>(null)
  const ok = useRef<HTMLParagraphElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const faseRef = useRef<HTMLInputElement>(null)
  const aceiteRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    origem.current = lerOrigem()
  }, [])

  // depois do envio o foco vai pra resposta (leitor de tela lê na hora)
  useEffect(() => {
    if (estado === "ok") ok.current?.focus()
  }, [estado])

  const alternar = (d: string) =>
    setTravas((m) => (m.includes(d) ? m.filter((x) => x !== d) : [...m, d]))

  async function enviar() {
    setEstado("enviando")
    try {
      const r = await fetch("/api/founders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          fase,
          travas: TRAVAS.filter((d) => travas.includes(d)),
          consentimento: aceite,
          website: armadilha,
          ...(origem.current ?? lerOrigem()),
        }),
      })
      setEstado(r.ok ? "ok" : "falhou")
    } catch {
      setEstado("falhou")
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (estado === "enviando") return
    const novos: Erros = {}
    if (!PARECE_EMAIL.test(email.trim())) novos.email = "Esse e-mail parece incompleto."
    if (!fase) novos.fase = "Escolha a fase do seu produto."
    if (!aceite) novos.consentimento = "Marque aqui pra eu poder te responder por e-mail."
    setErros(novos)
    if (novos.email) return emailRef.current?.focus()
    if (novos.fase) return faseRef.current?.focus()
    if (novos.consentimento) return aceiteRef.current?.focus()
    void enviar()
  }

  if (estado === "ok") {
    return tagDa(fase) === "founders-qualificado" ? (
      <p ref={ok} tabIndex={-1} className={styles.ok}>
        Recebi. Leio um por um e, se fizer sentido, te respondo por e-mail pra
        marcar uma conversa.
      </p>
    ) : (
      <p ref={ok} tabIndex={-1} className={styles.ok}>
        Valeu pelo contato. Por enquanto eu só atendo founders com produto no ar
        e cliente pagando. Até lá, o melhor caminho é o conteúdo que eu posto no{" "}
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>{" "}
        e no{" "}
        <a href={YOUTUBE} target="_blank" rel="noopener noreferrer">
          YouTube
        </a>
        .
      </p>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* como no ContactForm: o nome do campo mora dentro dele; o rótulo
          existe pro leitor de tela */}
      <div className={styles.field}>
        <label className="sr-only" htmlFor="fd-email">
          Seu e-mail
        </label>
        <input
          ref={emailRef}
          id="fd-email"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (erros.email) setErros((x) => ({ ...x, email: undefined }))
          }}
          aria-invalid={erros.email ? true : undefined}
          aria-describedby={erros.email ? "fd-email-erro" : undefined}
        />
        {erros.email ? (
          <p id="fd-email-erro" className={styles.erro} role="alert">
            {erros.email}
          </p>
        ) : null}
      </div>

      {/* a fase: escolha única e obrigatória, em pílulas */}
      <fieldset
        className={styles.opcoes}
        aria-describedby={erros.fase ? "fd-fase-erro" : undefined}
      >
        <legend className={styles.rotulo}>Em que fase está seu produto?</legend>
        <div className={styles.chips}>
          {FASES.map((d, i) => (
            <label key={d} className={styles.chip}>
              <input
                ref={i === 0 ? faseRef : undefined}
                type="radio"
                name="fase"
                value={d}
                checked={fase === d}
                aria-invalid={erros.fase ? true : undefined}
                onChange={() => {
                  setFase(d)
                  setErros((x) => ({ ...x, fase: undefined }))
                }}
              />
              <span>{d}</span>
            </label>
          ))}
        </div>
        {erros.fase ? (
          <p id="fd-fase-erro" className={styles.erro} role="alert">
            {erros.fase}
          </p>
        ) : null}
      </fieldset>

      <fieldset className={styles.opcoes}>
        <legend className={styles.rotulo}>
          Onde você sente que trava?{" "}
          <span className={styles.opcional}>(opcional, pode marcar mais de uma)</span>
        </legend>
        <div className={styles.chips}>
          {TRAVAS.map((d) => (
            <label key={d} className={styles.chip}>
              <input
                type="checkbox"
                name="travas"
                value={d}
                checked={travas.includes(d)}
                onChange={() => alternar(d)}
              />
              <span>{d}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <div className={styles.aceite}>
          <input
            ref={aceiteRef}
            id="fd-aceite"
            type="checkbox"
            name="consentimento"
            checked={aceite}
            onChange={(e) => {
              setAceite(e.target.checked)
              if (erros.consentimento) setErros((x) => ({ ...x, consentimento: undefined }))
            }}
            aria-invalid={erros.consentimento ? true : undefined}
            aria-describedby={erros.consentimento ? "fd-aceite-erro" : undefined}
          />
          {/* o link fica fora do <label>: clicar nele abre a política, não
              marca a caixa */}
          <p>
            <label htmlFor="fd-aceite">
              Aceito receber os e-mails do Rodrigo. Dá pra sair quando quiser.
            </label>{" "}
            <Link href="/privacidade">Política de privacidade</Link>
          </p>
        </div>
        {erros.consentimento ? (
          <p id="fd-aceite-erro" className={styles.erro} role="alert">
            {erros.consentimento}
          </p>
        ) : null}
      </div>

      {/* Armadilha de robô: fora da tela, sem foco no tab, sem autofill. */}
      <div className={styles.armadilha} aria-hidden="true">
        <label htmlFor="fd-website">Website</label>
        <input
          id="fd-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={armadilha}
          onChange={(e) => setArmadilha(e.target.value)}
        />
      </div>

      <div className={styles.actions}>
        <PillButton type="submit" busy={estado === "enviando"} busyLabel="Enviando">
          Enviar aplicação
        </PillButton>
      </div>

      <div aria-live="polite">
        {estado === "falhou" ? (
          <p className={styles.erro}>
            Não consegui salvar agora. Tenta de novo em instantes ou escreve pra{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        ) : null}
      </div>
    </form>
  )
}
