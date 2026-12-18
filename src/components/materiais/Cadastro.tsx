"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import PillButton from "@/components/PillButton"
import { lerOrigem } from "@/lib/materiais/origem"
import type { Pais } from "@/lib/materiais/paises"
import f from "@/components/FoundersForm.module.css"
import s from "./Cadastro.module.css"

/**
 * O cadastro que libera os materiais (18/12/2026), com as peças do
 * FoundersForm. Deu certo, vira o aviso de que o link foi pro e-mail: o
 * material só abre por ele. Se o envio falhar do nosso lado, o servidor
 * libera na hora e a página se atualiza no mesmo lugar.
 */

const PARECE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const FALHA = "Não consegui salvar agora. Tenta de novo em instantes."
const MENSAGEM = {
  nome: "Escreve seu nome.",
  email: "Esse e-mail parece incompleto.",
  telefone: "Confere o número, com DDD.",
  consentimento: "Marca aqui pra receber o material.",
}
type Campo = keyof typeof MENSAGEM
const CAMPOS = Object.keys(MENSAGEM) as Campo[]

/** (11) 91234-5678. Tira o 55 que o preenchimento automático traz junto. */
function mascaraBR(valor: string) {
  let d = valor.replace(/\D/g, "")
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2)
  d = d.replace(/^0+/, "").slice(0, 11)
  if (d.length <= 2) return d
  const meio = d.length > 10 ? 7 : 6
  return `(${d.slice(0, 2)}) ${d.slice(2, meio)}${d.length > meio ? `-${d.slice(meio)}` : ""}`
}

export default function Cadastro({ slug, paises, vencido }: { slug: string; paises: Pais[]; vencido: boolean }) {
  const router = useRouter()
  const [modo, setModo] = useState<"cadastro" | "entrar">(vencido ? "entrar" : "cadastro")
  const [enviando, setEnviando] = useState(false)
  const [liberando, liberar] = useTransition()
  const [feito, setFeito] = useState<"" | "liberado" | "enviado" | "link">("")
  const [falha, setFalha] = useState("")
  const [erros, setErros] = useState<Partial<Record<Campo, boolean>>>({})
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [pais, setPais] = useState("BR")
  const [telefone, setTelefone] = useState("")
  const [aceite, setAceite] = useState(false)
  const [armadilha, setArmadilha] = useState("")
  const origem = useRef<ReturnType<typeof lerOrigem> | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const resposta = useRef<HTMLParagraphElement>(null)
  const ocupado = enviando || liberando

  useEffect(() => {
    origem.current = lerOrigem()
  }, [])
  useEffect(() => {
    if (feito === "link" || feito === "enviado") resposta.current?.focus()
  }, [feito])

  const limpar = (c: Campo) => setErros((x) => (x[c] ? { ...x, [c]: false } : x))
  function apontar(campos: Campo[]) {
    setErros(Object.fromEntries(campos.map((c) => [c, true])))
    form.current?.querySelector<HTMLElement>(`#mt-${campos[0]}`)?.focus()
  }
  function trocarModo(m: typeof modo) {
    setModo(m)
    setErros({})
    setFalha("")
    setFeito("")
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    if (ocupado) return
    const digitos = telefone.replace(/\D/g, "").length
    const ruins = CAMPOS.filter((c) => {
      if (c === "email") return !PARECE_EMAIL.test(email.trim())
      if (modo === "entrar") return false
      if (c === "nome") return nome.trim().length < 2
      if (c === "telefone") return pais === "BR" ? digitos < 10 : digitos < 5
      return !aceite
    })
    setFalha("")
    if (ruins.length) return apontar(ruins)
    setErros({})
    setEnviando(true)
    try {
      const r = await fetch(`/api/materiais/${modo === "entrar" ? "entrar" : "cadastro"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug, nome, email, pais, telefone,
          consentimento: aceite,
          website: armadilha,
          ...(origem.current ?? lerOrigem()),
        }),
      })
      if (r.ok && modo === "entrar") setFeito("link")
      else if (r.ok) {
        const { aberto } = (await r.json().catch(() => ({}))) as { aberto?: boolean }
        setFeito(aberto ? "liberado" : "enviado")
        if (aberto) liberar(() => router.refresh())
      } else {
        const corpo = (await r.json().catch(() => null)) as { campos?: Campo[] } | null
        if (corpo?.campos?.length) apontar(corpo.campos)
        else setFalha(r.status === 429 ? "Muitas tentativas seguidas. Espera uns minutos e tenta de novo." : FALHA)
      }
    } catch {
      setFalha(FALHA)
    } finally {
      setEnviando(false)
    }
  }

  const erro = (c: Campo) =>
    erros[c] ? (
      <p id={`mt-${c}-erro`} className={f.erro} role="alert">
        {MENSAGEM[c]}
      </p>
    ) : null
  const aria = (c: Campo) => ({
    "aria-invalid": erros[c] || undefined,
    "aria-describedby": erros[c] ? `mt-${c}-erro` : undefined,
  })

  if (feito === "enviado") {
    return (
      <div className={s.form}>
        <p ref={resposta} tabIndex={-1} className={`${f.ok} ${s.enviado}`}>
          Pronto! Mandei o link do material pra {email.trim()}.
        </p>
        <p className={s.nota}>
          É só abrir o e-mail e clicar no botão. Se não chegar em uns minutos,
          olha também o spam.
        </p>
        <p className={s.nota}>
          Não chegou ou o e-mail tá errado?{" "}
          <button type="button" className={s.texto} onClick={() => trocarModo("cadastro")}>
            Corrigir e enviar de novo
          </button>
        </p>
      </div>
    )
  }

  if (feito === "link") {
    return (
      <div className={s.form}>
        <p ref={resposta} tabIndex={-1} className={f.ok}>
          Se esse e-mail já tem cadastro, o link de acesso chega em instantes.
          Olha também o spam.
        </p>
        <p className={s.nota}>
          Não chegou?{" "}
          <button type="button" className={s.texto} onClick={() => trocarModo("cadastro")}>
            Preenche de novo
          </button>{" "}
          que eu mando outro.
        </p>
      </div>
    )
  }

  return (
    <form ref={form} className={s.form} onSubmit={enviar} noValidate>
      <div className={s.topo}>
        <p className={s.chamada}>{modo === "entrar" ? "Entra com seu e-mail" : "Pega o material"}</p>
        <p className={s.nota}>
          {modo === "cadastro"
            ? "Preenche aí que eu mando o link pro seu e-mail."
            : vencido
              ? "Esse link venceu. Pede outro aqui."
              : "O link de acesso chega na sua caixa de entrada."}
        </p>
      </div>

      {modo === "cadastro" ? (
        <div className={f.field}>
          <label className="sr-only" htmlFor="mt-nome">Seu nome</label>
          <input
            id="mt-nome" name="name" autoComplete="name" placeholder="Seu nome" maxLength={120}
            value={nome}
            onChange={(e) => { setNome(e.target.value); limpar("nome") }}
            {...aria("nome")}
          />
          {erro("nome")}
        </div>
      ) : null}

      <div className={f.field}>
        <label className="sr-only" htmlFor="mt-email">Seu e-mail</label>
        <input
          id="mt-email" type="email" name="email" inputMode="email" autoComplete="email" placeholder="Seu e-mail"
          value={email}
          onChange={(e) => { setEmail(e.target.value); limpar("email") }}
          {...aria("email")}
        />
        {erro("email")}
      </div>

      {modo === "cadastro" ? (
        <>
          <div>
            <div className={s.telefone}>
              {/* o seletor de verdade fica por cima, transparente: fechado,
                  mostra só o código do país */}
              <div className={s.pais}>
                <span aria-hidden="true">{paises.find((p) => p.sigla === pais)?.ddi}</span>
                <select
                  aria-label="País do WhatsApp" name="pais" autoComplete="off" value={pais}
                  onChange={(e) => {
                    setPais(e.target.value)
                    setTelefone((t) => (e.target.value === "BR" ? mascaraBR(t) : t.replace(/\D/g, "")))
                    limpar("telefone")
                  }}
                >
                  {paises.map((p) => (
                    <option key={p.sigla} value={p.sigla}>{p.nome} ({p.ddi})</option>
                  ))}
                </select>
              </div>
              <div className={f.field}>
                <label className="sr-only" htmlFor="mt-telefone">Seu WhatsApp</label>
                <input
                  id="mt-telefone" type="tel" name="tel" inputMode="tel" autoComplete="tel" placeholder="Seu WhatsApp"
                  value={telefone}
                  onChange={(e) => {
                    setTelefone(pais === "BR" ? mascaraBR(e.target.value) : e.target.value.replace(/[^\d ()+-]/g, "").slice(0, 24))
                    limpar("telefone")
                  }}
                  {...aria("telefone")}
                />
              </div>
            </div>
            {erro("telefone")}
          </div>

          <div>
            <div className={f.aceite}>
              <input
                id="mt-consentimento" type="checkbox" name="consentimento" checked={aceite}
                onChange={(e) => { setAceite(e.target.checked); limpar("consentimento") }}
                {...aria("consentimento")}
              />
              <p>
                <label htmlFor="mt-consentimento">
                  Aceito receber materiais e novidades do Rodrigo Bondioli por e-mail e WhatsApp.
                </label>{" "}
                <Link href="/privacidade">Política de privacidade</Link>
              </p>
            </div>
            {erro("consentimento")}
          </div>
        </>
      ) : null}

      {/* Armadilha de robô: fora da tela, sem foco no tab, sem autofill. */}
      <div className={f.armadilha} aria-hidden="true">
        <label htmlFor="mt-website">Website</label>
        <input id="mt-website" name="website" tabIndex={-1} autoComplete="off" value={armadilha} onChange={(e) => setArmadilha(e.target.value)} />
      </div>

      <div className={s.actions}>
        <PillButton type="submit" busy={ocupado} busyLabel="Enviando">
          {modo === "entrar" ? "Enviar link" : "Receber por e-mail"}
        </PillButton>
        <button type="button" className={s.texto} onClick={() => trocarModo(modo === "entrar" ? "cadastro" : "entrar")}>
          {modo === "entrar" ? "Ainda não me cadastrei" : "Já me cadastrei"}
        </button>
      </div>

      <div aria-live="polite">
        {falha ? <p className={f.erro}>{falha}</p> : null}
        {/* só aparece se o navegador recusou o cookie: com ele, esta tela
            já deu lugar ao material */}
        {feito === "liberado" && !ocupado ? (
          <p className={s.nota}>Cadastro feito. Se o material não abrir, recarrega a página.</p>
        ) : null}
      </div>
    </form>
  )
}
