// Genera la ficha del perfil. Edita los datos y corre: node ficha/ficha.mjs
import { writeFileSync } from 'node:fs'

// Cada columna lleva sus secciones de arriba abajo
const idiomas = {
  en: {
    titulo: 'Angel Concha, profile card',
    proyectosTitulo: 'Projects',
    columnas: [
      [
        ['angel@arequipa', [
          ['Role', 'Tech Lead | Software Engineer III'],
          ['Uptime', '3+ years in production'],
          ['Location', 'Arequipa, Peru, remote'],
          ['Education', 'Computer Science, UNSA'],
          ['Languages', 'Spanish, English, French'],
        ]],
        ['Stack, subject to change', [
          ['Today', 'Java, Spring, TypeScript, AWS'],
          ['Also', 'React, Python, Postgres, Kafka'],
          ['Tomorrow', 'Rust? Go? Give me a week'],
          ['Always', 'the fundamentals'],
        ]],
      ],
      [
        ['What I do', [
          ['Integrate', 'APIs, webhooks, payments, events'],
          ['Applied AI', 'RAG, agents, MCP'],
          ['Operate', 'observability, incidents'],
        ]],
        ['Contact', [
          ['Web', 'angeltomas.dev'],
          ['Email', 'conchalaymeangeltomas@gmail.com'],
          ['LinkedIn', 'angel-tomas-concha-layme'],
          ['TikTok', '@angel.tomas.c'],
          ['Instagram', '@angel.tomas.c'],
          ['X', '@angel_tomas_c'],
        ]],
      ],
    ],
    proyectos: [
      { nombre: 'Calce', estado: 'in development', texto: ['Build outfits from real', 'stores and see them on', 'your own photo.'] },
      { nombre: 'MiMalla', estado: 'live', activo: true, texto: ['Interactive curriculum maps', 'to make sense of your', 'degree.'] },
      { nombre: 'Umbral', estado: 'in development', texto: ['Multiplayer card game of', 'trust and betrayal.'] },
    ],
  },
  es: {
    titulo: 'Ficha de Angel Concha',
    proyectosTitulo: 'Proyectos',
    columnas: [
      [
        ['angel@arequipa', [
          ['Puesto', 'Tech Lead | Software Engineer III'],
          ['Uptime', '3+ años en producción'],
          ['Ubicación', 'Arequipa, Perú, en remoto'],
          ['Estudios', 'Ciencia de la Computación, UNSA'],
          ['Idiomas', 'español, inglés, francés'],
        ]],
        ['Stack, sujeto a cambios', [
          ['Hoy', 'Java, Spring, TypeScript, AWS'],
          ['También', 'React, Python, Postgres, Kafka'],
          ['Mañana', '¿Rust? ¿Go? Dame una semana'],
          ['Siempre', 'los fundamentos'],
        ]],
      ],
      [
        ['Qué hago', [
          ['Integrar', 'APIs, webhooks, pagos, eventos'],
          ['IA aplicada', 'RAG, agentes, MCP'],
          ['Operar', 'observabilidad, incidentes'],
        ]],
        ['Contacto', [
          ['Web', 'angeltomas.dev'],
          ['Correo', 'conchalaymeangeltomas@gmail.com'],
          ['LinkedIn', 'angel-tomas-concha-layme'],
          ['TikTok', '@angel.tomas.c'],
          ['Instagram', '@angel.tomas.c'],
          ['X', '@angel_tomas_c'],
        ]],
      ],
    ],
    proyectos: [
      { nombre: 'Calce', estado: 'en desarrollo', texto: ['Arma outfits con ropa de', 'tiendas reales y míralos', 'puestos en tu foto.'] },
      { nombre: 'MiMalla', estado: 'en línea', activo: true, texto: ['Mallas curriculares', 'interactivas para entender', 'tu carrera.'] },
      { nombre: 'Umbral', estado: 'en desarrollo', texto: ['Juego de cartas', 'multijugador de confianza', 'y traición.'] },
    ],
  },
}

const temas = {
  oscura: { fondo: '#161b22', caja: '#0d1117', borde: '#30363d', texto: '#e6edf3', suave: '#9198a1', clave: '#ffa657', valor: '#a5d6ff', vivo: '#7ee787', puntos: '#4b535d' },
  clara: { fondo: '#f6f8fa', caja: '#ffffff', borde: '#d1d9e0', texto: '#1f2328', suave: '#59636e', clave: '#953800', valor: '#0a3069', vivo: '#116329', puntos: '#afb8c1' },
}

const W = 846, M = 26, T = 14, CH = T * 0.6, ALTO = 22, CALLE = 34
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// textLength fija el ancho: se ve igual con la fuente monoespaciada de cada sistema
const txt = (x, y, s, color, { t = T, negrita = false } = {}) => {
  const n = [...s].length
  return `<text x="${+x.toFixed(2)}" y="${+y.toFixed(2)}" font-size="${t}" fill="${color}"${negrita ? ' font-weight="700"' : ''} textLength="${+(n * t * 0.6).toFixed(2)}">${esc(s).replace(/ /g, '\u00a0')}</text>`
}
const derecha = (x, y, s, color, o = {}) => txt(x - [...s].length * (o.t ?? T) * 0.6, y, s, color, o)
const titulo = (x, y, s, c, fin = W - M) => txt(x, y, s, c.texto, { negrita: true }) + `<path d="M${(x + ([...s].length + 1) * CH).toFixed(1)} ${y - 4.5}H${fin}" stroke="${c.suave}"/>`

function ficha(c, { titulo: nombreFicha, proyectosTitulo, columnas, proyectos }) {
  const o = []
  const ancho = (W - 2 * M - CALLE) / 2
  let fin = 0
  columnas.forEach((secciones, n) => {
    const x = M + n * (ancho + CALLE), x2 = x + ancho
    let y = 42
    secciones.forEach(([seccion, filas], i) => {
      if (i) y += 16
      o.push(titulo(x, y, seccion, c, x2)); y += ALTO
      for (const [k, v] of filas) {
        const a = x + ([...k].length + 2) * CH, b = x2 - ([...v].length + 1) * CH
        o.push(txt(x, y, `${k}:`, c.clave), derecha(x2, y, v, c.valor))
        if (b - a > 6) o.push(`<path d="M${a.toFixed(1)} ${y - 1}H${b.toFixed(1)}" stroke="${c.puntos}" stroke-width="1.6" stroke-dasharray="1.6 4"/>`)
        y += ALTO
      }
    })
    fin = Math.max(fin, y - ALTO)
  })
  let y = fin + 38
  o.push(titulo(M, y, proyectosTitulo, c)); y += 18
  const g = 12, w = (W - 2 * M - 2 * g) / 3, h = 100
  proyectos.forEach((p, i) => {
    const x = M + i * (w + g)
    o.push(`<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h}" rx="7" fill="${c.caja}" stroke="${c.borde}"/>`)
    o.push(txt(x + 14, y + 26, p.nombre, c.clave, { t: 15, negrita: true }), derecha(x + w - 14, y + 26, p.estado, p.activo ? c.vivo : c.suave, { t: 12.5 }))
    p.texto.forEach((l, j) => o.push(txt(x + 14, y + 49 + j * 17.5, l, c.texto, { t: 13 })))
  })
  const H = Math.round(y + h + M)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${nombreFicha}" font-family="ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace"><rect width="${W}" height="${H}" rx="12" fill="${c.fondo}"/>\n${o.join('\n')}\n</svg>\n`
}

for (const [idioma, textos] of Object.entries(idiomas))
  for (const [tema, c] of Object.entries(temas)) writeFileSync(new URL(`./${idioma}-${tema}.svg`, import.meta.url), ficha(c, textos))
