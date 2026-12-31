/**
 * O bonequinho da marca (31/12/2026): um rosto que pula e muda de corpo,
 * bola, quadrado e triângulo, num laço de 24s. O olho tracinho é a
 * experiência, o "+" é o experimento, e eles trocam de lugar numa piscada.
 * O ritmo é torto de propósito (pedido do Rodrigo): duas trocas seguidas,
 * depois uma parada longa, piscada simples, dupla ou preguiçosa.
 *
 * Conta pura: `quadro(t)` devolve os dois paths do instante `t`, numa caixa
 * de 200×200 com o centro em 0,0. Parado (t = 0) é igual a CORPO e OLHOS. O
 * corpo sai num path só, com o rosto e a boca vazados (evenodd): a cor do
 * fundo aparece por trás e serve aos dois temas.
 */

type Ponto = [number, number]
type Forma = "bola" | "quadrado" | "triangulo"

// a marca parada
export const CORPO =
  "M-100 0A100 100 0 1 1 100 0A100 100 0 1 1 -100 0ZM-87.636 8A88 88 0 1 1 87.636 8C72.636 -1 46 0 34 14C24 26 10 24 0 14C-10 24 -24 26 -34 14C-46 0 -72.636 -1 -87.636 8ZM-10.798 42.661A23.25 23.25 0 0 0 14.798 42.661A4 4 0 0 1 19.202 49.339A31.25 31.25 0 0 1 -15.202 49.339A4 4 0 0 1 -10.798 42.661Z"
export const OLHOS = "M-26 -40V-16M34 -43V-13M19 -28H49"
export const TRACO = 10

/** duração do laço, em segundos (múltiplo de 1,5, o passo da respiração) */
export const LACO = 24

// raio do corpo grau a grau, a partir da esquerda, no sentido horário
const RAIOS: Record<Exclude<Forma, "bola">, number[]> = {
  quadrado: [92,92.01,92.06,92.13,92.22,92.35,92.5,92.69,92.9,93.15,93.42,93.71,94.06,94.43,94.81,95.24,95.7,96.19,96.75,97.3,97.91,98.56,99.23,99.94,100.72,101.53,102.38,103.25,104.21,105.2,106.22,107.33,108.48,109.72,110.99,112.29,113.69,114.97,116,116.94,117.69,118.27,118.75,119.08,119.27,119.34,119.27,119.08,118.74,118.29,117.67,116.91,116.02,114.94,113.72,112.32,110.95,109.68,108.5,107.36,106.25,105.17,104.18,103.28,102.35,101.51,100.69,99.96,99.21,98.53,97.89,97.31,96.73,96.21,95.72,95.25,94.82,94.42,94.04,93.72,93.43,93.14,92.9,92.69,92.51,92.36,92.23,92.13,92.06,92.02,92,92.01,92.06,92.13,92.22,92.35,92.5,92.69,92.9,93.15,93.42,93.71,94.06,94.43,94.81,95.24,95.7,96.19,96.75,97.3,97.91,98.56,99.23,99.94,100.72,101.53,102.38,103.25,104.21,105.2,106.22,107.33,108.48,109.72,110.99,112.29,113.69,114.97,116,116.94,117.69,118.27,118.75,119.08,119.27,119.34,119.27,119.08,118.74,118.29,117.67,116.91,116.02,114.94,113.72,112.32,110.95,109.68,108.5,107.36,106.25,105.17,104.18,103.28,102.35,101.51,100.69,99.96,99.21,98.53,97.89,97.31,96.73,96.21,95.72,95.25,94.82,94.42,94.04,93.72,93.43,93.14,92.9,92.69,92.51,92.36,92.23,92.13,92.06,92.02,92,92.01,92.06,92.13,92.22,92.35,92.5,92.69,92.9,93.15,93.42,93.71,94.06,94.43,94.81,95.24,95.7,96.19,96.75,97.3,97.91,98.56,99.23,99.94,100.72,101.53,102.38,103.25,104.21,105.2,106.22,107.33,108.48,109.72,110.99,112.29,113.69,114.97,116,116.94,117.69,118.27,118.75,119.08,119.27,119.34,119.27,119.08,118.74,118.29,117.67,116.91,116.02,114.94,113.72,112.32,110.95,109.68,108.5,107.36,106.25,105.17,104.18,103.28,102.35,101.51,100.69,99.96,99.21,98.53,97.89,97.31,96.73,96.21,95.72,95.25,94.82,94.42,94.04,93.72,93.43,93.14,92.9,92.69,92.51,92.36,92.23,92.13,92.06,92.02,92,92.01,92.06,92.13,92.22,92.35,92.5,92.69,92.9,93.15,93.42,93.71,94.06,94.43,94.81,95.24,95.7,96.19,96.75,97.3,97.91,98.56,99.23,99.94,100.72,101.53,102.38,103.25,104.21,105.2,106.22,107.33,108.48,109.72,110.99,112.29,113.69,114.97,116,116.94,117.69,118.27,118.75,119.08,119.27,119.34,119.27,119.08,118.74,118.29,117.67,116.91,116.02,114.94,113.72,112.32,110.95,109.68,108.5,107.36,106.25,105.17,104.18,103.28,102.35,101.51,100.69,99.96,99.21,98.53,97.89,97.31,96.73,96.21,95.72,95.25,94.82,94.42,94.04,93.72,93.43,93.14,92.9,92.69,92.51,92.36,92.23,92.13,92.06,92.02],
  triangulo: [69.94,69.3,68.67,68.07,67.54,66.98,66.49,66.01,65.6,65.16,64.78,64.39,64.05,63.73,63.43,63.15,62.88,62.66,62.44,62.25,62.07,61.92,61.78,61.67,61.57,61.49,61.43,61.39,61.37,61.37,61.38,61.42,61.47,61.54,61.64,61.74,61.87,62.03,62.19,62.39,62.58,62.82,63.08,63.35,63.65,63.96,64.3,64.65,65.03,65.45,65.9,66.33,66.86,67.37,67.9,68.5,69.11,69.75,70.41,71.14,71.84,72.67,73.47,74.34,75.24,76.16,77.17,78.26,79.38,80.53,81.76,83.02,84.38,85.83,87.31,88.89,90.57,92.36,93.91,95.33,96.58,97.65,98.6,99.4,100.09,100.65,101.13,101.49,101.74,101.89,101.94,101.89,101.74,101.49,101.13,100.65,100.1,99.4,98.6,97.65,96.58,95.33,93.91,92.36,90.57,88.89,87.31,85.83,84.38,83.02,81.76,80.53,79.38,78.26,77.17,76.16,75.24,74.34,73.47,72.67,71.84,71.09,70.41,69.75,69.11,68.5,67.9,67.37,66.82,66.33,65.9,65.45,65.03,64.66,64.3,63.97,63.65,63.35,63.08,62.82,62.58,62.39,62.19,62.03,61.87,61.74,61.64,61.54,61.47,61.42,61.38,61.37,61.37,61.39,61.43,61.49,61.57,61.67,61.78,61.92,62.07,62.25,62.44,62.66,62.88,63.15,63.43,63.73,64.05,64.39,64.78,65.16,65.6,66.01,66.49,66.98,67.54,68.07,68.67,69.3,69.94,70.61,71.34,72.1,72.89,73.69,74.57,75.54,76.47,77.48,78.58,79.7,80.85,82.1,83.43,84.8,86.26,87.82,89.41,91.1,92.9,94.8,96.82,98.86,101.18,103.53,106.08,108.75,111.62,114.31,116.46,118.25,119.72,120.96,122.03,122.88,123.53,124.02,124.35,124.52,124.52,124.37,124.05,123.57,122.93,122.09,121.09,119.81,118.34,116.58,114.88,113.21,111.64,110.18,108.8,107.4,106.15,104.94,103.75,102.66,101.59,100.61,99.66,98.74,97.9,97.09,96.35,95.6,94.91,94.26,93.63,93.07,92.54,92.01,91.56,91.11,90.69,90.32,89.96,89.65,89.36,89.1,88.87,88.66,88.48,88.33,88.22,88.12,88.05,88.01,88,88.01,88.05,88.12,88.22,88.33,88.48,88.66,88.87,89.1,89.36,89.65,89.96,90.32,90.69,91.11,91.56,92.01,92.54,93.07,93.63,94.26,94.91,95.6,96.35,97.09,97.9,98.74,99.66,100.61,101.59,102.66,103.75,104.94,106.15,107.4,108.8,110.18,111.64,113.21,114.88,116.58,118.34,119.81,121.09,122.09,122.93,123.57,124.05,124.37,124.52,124.52,124.35,124.02,123.53,122.88,122.03,120.96,119.72,118.25,116.46,114.31,111.62,108.75,106.08,103.53,101.18,98.86,96.82,94.8,92.9,91.1,89.41,87.74,86.26,84.8,83.43,82.1,80.85,79.71,78.58,77.48,76.47,75.54,74.57,73.69,72.89,72.1,71.34,70.61],
}
const polar = (raio: (i: number) => number): Ponto[] =>
  Array.from({ length: 360 }, (_, i) => {
    const w = (i * Math.PI) / 180 - Math.PI
    return [raio(i) * Math.cos(w), raio(i) * Math.sin(w)]
  })

// a linha da barba: x da ponta, y da ponta, escala do bigode
function barba(x: number, y: number, k: number): Ponto[] {
  const meia: Ponto[][] = [
    [[x, y], [x - 15 * k, y - 9], [46 * k, y - 8], [34 * k, y + 6]],
    [[34 * k, y + 6], [24 * k, y + 18], [10 * k, y + 16], [0, y + 6]],
  ]
  const direita = meia.flatMap(([a, b, c, d]) =>
    Array.from({ length: 16 }, (_, i): Ponto => {
      const t = i / 16
      const u = 1 - t
      const eixo = (n: 0 | 1) => u ** 3 * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t ** 3 * d[n]
      return [eixo(0), eixo(1)]
    }),
  )
  return [...direita, [0, y + 6], ...direita.map(([px, py]): Ponto => [-px, py]).reverse()]
}

// pe: do centro até o chão · olhos: x, y, meia distância, tamanho · massa: eixo
const FORMAS: Record<Forma, { corpo: Ponto[]; barba: Ponto[]; pe: number; olhos: number[]; boca: number }> = {
  bola: { corpo: polar(() => 100), barba: barba(87.636, 8, 1), pe: 100, olhos: [0, -28, 30, 15], boca: 46 },
  quadrado: { corpo: polar((i) => RAIOS.quadrado[i]), barba: barba(80, 8, 1), pe: 92, olhos: [0, -28, 30, 15], boca: 46 },
  triangulo: { corpo: polar((i) => RAIOS.triangulo[i]), barba: barba(77.011, 38, 0.94), pe: 88, olhos: [0, 9, 22, 11.5], boca: 66 },
}

const CONTORNO = 12
const PREPARO = 0.26 // agacha
const VOO = 0.34 // no ar, e é onde troca de corpo
// força: 1 é o pulo normal; menos é um pulinho mais baixo e mais curto.
// Entre um pulo e outro, no mínimo 1,15s, senão corta a queda no meio.
const PULOS: { t: number; de: Forma; para: Forma; forca: number }[] = [
  { t: 1.9, de: "bola", para: "quadrado", forca: 0.9 },
  { t: 3.2, de: "quadrado", para: "triangulo", forca: 1.08 },
  { t: 7.4, de: "triangulo", para: "bola", forca: 0.75 },
  { t: 9.6, de: "bola", para: "triangulo", forca: 1 },
  { t: 10.8, de: "triangulo", para: "quadrado", forca: 0.7 },
  { t: 15.6, de: "quadrado", para: "bola", forca: 1.08 },
  { t: 16.9, de: "bola", para: "quadrado", forca: 0.7 },
  { t: 20.6, de: "quadrado", para: "bola", forca: 0.95 },
]
// número par de trocas, pra terminar como começou · lenta: a preguiçosa
const PISCADAS: { t: number; troca?: boolean; lenta?: boolean }[] = [
  { t: 0.95 },
  { t: 4.5, troca: true },
  { t: 4.77 },
  { t: 6.35 },
  { t: 8.7, lenta: true },
  { t: 12.1 },
  { t: 13.4, troca: true },
  { t: 13.67 },
  { t: 14.95 },
  { t: 18.3 },
  { t: 19.4, troca: true },
  { t: 21.7 },
  { t: 21.97 },
  { t: 23.1, troca: true, lenta: true },
]
// pra onde olha: instante, lado (-1 a 1)
const OLHAR = [
  [0, 1], [0.5, 1], [0.75, -0.9], [1.5, -0.9], [1.75, 1], [5.2, 1], [5.45, -1], [6, -1], [6.2, 0.3], [7.1, 0.3],
  [7.3, 1], [8.5, 1], [8.75, -0.8], [9.4, -0.8], [9.6, 1], [12.6, 1], [12.85, -1], [14.2, -1], [14.5, 0.2],
  [15.3, 0.2], [15.5, -0.6], [17.8, -0.6], [18.05, 1], [20.2, 1], [20.4, -1], [21.4, -1], [21.65, 0.6], [22.6, 0.6],
  [22.9, 1], [24, 1],
]

const limitar = (x: number) => Math.min(1, Math.max(0, x))
const entre = (a: number, b: number, t: number) => a + (b - a) * t
const suave = (a: number, b: number, x: number, n: number) => {
  const k = limitar((x - a) / (b - a))
  return k < 0.5 ? 0.5 * (2 * k) ** n : 1 - 0.5 * (2 - 2 * k) ** n
}
// mola que vai de 0 a 1 passando um pouco do ponto
const mola = (t: number, w: number, z: number) => {
  if (t <= 0) return 0
  const d = w * Math.sqrt(1 - z * z)
  return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w) / d) * Math.sin(d * t))
}
// a pancada da queda, que balança até parar
const pancada = (t: number, w: number, z: number) => {
  if (t <= 0) return 0
  const d = w * Math.sqrt(1 - z * z)
  return (Math.exp(-z * w * t) * Math.sin(d * t)) / d
}
const misturar = (a: Ponto[], b: Ponto[], k: number) =>
  a.map(([x, y], i): Ponto => [entre(x, b[i][0], k), entre(y, b[i][1], k)])

// O rosto é o corpo encolhido CONTORNO pra dentro e cortado na linha da
// barba: assim a borda tem a mesma espessura também no meio da troca.
function rosto(corpo: Ponto[], linha: Ponto[], dy: number): Ponto[] {
  const n = corpo.length
  const dentro = corpo.map((p, i): Ponto => {
    const a = corpo[(i + n - 2) % n]
    const b = corpo[(i + 2) % n]
    const x = b[0] - a[0]
    const y = b[1] - a[1]
    const l = Math.hypot(x, y)
    return [p[0] - (y / l) * CONTORNO, p[1] + (x / l) * CONTORNO]
  })
  const corte = linha[0][1] + dy
  const volta = [...dentro.slice(270), ...dentro.slice(0, 270)] // de baixo, pela esquerda
  const cruzar = (p: Ponto, q: Ponto): Ponto => [p[0] + ((corte - p[1]) / (q[1] - p[1])) * (q[0] - p[0]), corte]
  const cima: Ponto[] = []
  for (let i = 1; i < n; i++) {
    const p = volta[i - 1]
    const q = volta[i]
    if (p[1] >= corte && q[1] < corte) cima.push(cruzar(p, q))
    if (q[1] < corte) cima.push(q)
    if (p[1] < corte && q[1] >= corte) cima.push(cruzar(p, q))
  }
  const esq = cima[0][0]
  const dir = cima[cima.length - 1][0]
  const ponta = linha[0][0]
  // as pontas da barba esticam até encostar na borda; o bigode não mexe
  return [
    ...cima,
    ...linha.map(([x, y]): Ponto => {
      const k = limitar((Math.abs(x) - 34) / (ponta - 34))
      return [x + k * (x > 0 ? dir - ponta : esq + ponta), y + dy]
    }),
  ]
}

// contorno de um traço de 8 com as pontas redondas, pra vazar a boca
function engrossar(l: Ponto[]): Ponto[] {
  const r = 4
  const ang = l.map((_, i) => {
    const a = l[Math.max(0, i - 1)]
    const b = l[Math.min(l.length - 1, i + 1)]
    return Math.atan2(b[1] - a[1], b[0] - a[0])
  })
  const em = (i: number, g: number): Ponto => [l[i][0] + r * Math.cos(ang[i] + g), l[i][1] + r * Math.sin(ang[i] + g)]
  const f = l.length - 1
  const meiaVolta = (i: number, g: number) => Array.from({ length: 7 }, (_, k) => em(i, g + ((k + 1) * Math.PI) / 8))
  return [
    ...l.map((_, i) => em(i, -Math.PI / 2)),
    ...meiaVolta(f, -Math.PI / 2),
    ...l.map((_, i) => em(f - i, Math.PI / 2)),
    ...meiaVolta(0, Math.PI / 2),
  ]
}

const n2 = (v: number) => Math.round(v * 100) / 100
const path = (l: Ponto[], fim = "Z") => "M" + l.map(([x, y]) => `${n2(x)} ${n2(y)}`).join("L") + fim

export function quadro(tempo: number) {
  const t = ((tempo % LACO) + LACO) % LACO
  const pulo = PULOS.findLast((p) => t >= p.t)
  const de = FORMAS[pulo?.de ?? "bola"]
  const para = FORMAS[pulo?.para ?? "bola"]
  const forca = pulo?.forca ?? 1
  const voo = VOO * Math.sqrt(forca)
  const u = pulo ? t - pulo.t - PREPARO : -1 // desde que saiu do chão
  const m = mola(u - 0.03, 17, 0.62) // o corpo troca primeiro…
  const mr = mola(u - 0.07, 14, 0.6) // …e a cara chega depois

  const agacha = pulo ? suave(0, PREPARO, t - pulo.t, 2) * (1 - suave(0, 0.07, u, 2)) : 0
  const ar = u > 0 && u < voo ? u / voo : 0
  const altura = -4 * 62 * forca * ar * (1 - ar)
  const respira = 0.01 * Math.sin((2 * Math.PI * t) / 1.5) * (pulo ? (u <= 0 ? 1 - agacha : suave(0, 0.4, u - voo, 2)) : 1)
  const sy =
    1 -
    0.17 * agacha +
    0.13 * Math.sin(Math.PI * ar) * (1 - 0.4 * suave(0.3, 0.8, ar, 2)) -
    2.9 * forca * pancada(u - voo, 21, 0.24) +
    respira
  const sx = 1 / Math.sqrt(Math.max(0.4, sy))
  const pe = entre(de.pe, para.pe, limitar(m))
  const por = ([x, y]: Ponto): Ponto => [x * sx, (y - pe) * sy + 100 + altura]

  const i = Math.max(0, OLHAR.findLastIndex(([q]) => t >= q))
  const [q0, l0] = OLHAR[i]
  const [q1, l1] = OLHAR[Math.min(i + 1, OLHAR.length - 1)]
  const olhar = q1 > q0 ? entre(l0, l1, suave(q0, q1, t, 3.4)) : l0
  const [ox, oy, dist, tam] = de.olhos.map((v, k) => entre(v, para.olhos[k], mr))
  const atraso = -altura * 0.05 - agacha * 5
  let aberto = 1
  let trocado = false
  for (const p of PISCADAS) {
    const d = (t - p.t) / (p.lenta ? 2 : 1)
    if (d > 0 && d < 0.24) aberto = Math.min(aberto, d < 0.08 ? 1 - suave(0, 0.08, d, 2) : suave(0.11, 0.24, d, 2))
    if (p.troca && d >= 0.09) trocado = !trocado
  }

  const x = ox + olhar * 4
  const y = oy + atraso
  const s = tam * (1 + 0.16 * Math.sin(Math.PI * ar)) // arregala no ar
  let olhos = ""
  for (const lado of [-1, 1]) {
    const mais = lado > 0 !== trocado
    const cx = x + lado * dist
    const h = Math.max(mais ? s * aberto : 0, (1 - aberto) * s * 0.95)
    const v = (mais ? s : s * 0.8) * aberto
    if (h > 0.05) olhos += path([por([cx - h, y]), por([cx + h, y])], "")
    if (v > 0.05) olhos += path([por([cx, y - v]), por([cx, y + v])], "")
  }

  const by = entre(de.boca, para.boca, mr) + atraso * 0.6
  const largura = 15 + 5 * Math.sin(Math.PI * ar)
  const curva = 9 + 9 * Math.sin(Math.PI * ar)
  const boca = Array.from({ length: 13 }, (_, k): Ponto => {
    const p = k / 6 - 1
    return por([p * largura + olhar * 1.5, by + curva * 0.5 * (1 - p * p)])
  })

  const corpo = misturar(de.corpo, para.corpo, m)
  const face = rosto(corpo, misturar(de.barba, para.barba, m), atraso * 0.6)
  return { corpo: path(corpo.map(por)) + path(face.map(por)) + path(engrossar(boca)), olhos }
}
