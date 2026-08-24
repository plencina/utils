// Definimos tu método
const d = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

const q = {
    a: "[Aleph] El Origen = La unidad absoluta, el aire, el impulso inicial antes de la forma.",
    b: "[Beth] El Recipiente =	La casa, el útero, la estructura que contiene la energía.",
    c: "[Gimel] El Enlace =	El movimiento, el puente entre dos puntos, la comunicación.",
    d: "[Daleth] La Puerta = La división que permite entrar a un nuevo estado. El dominio.",
    e: "[He] El Aliento = La ventana, el éter, la vida que anima la materia.",
    f: "[Vav] El Gancho = La unión, el clavo que sostiene la realidad física.",
    g: "[Guimel] La Gestación = La espiral de crecimiento, la generación de resultados.",
    h: "[Cheth] El Límite =	El cercado, la protección, la barrera necesaria para la identidad.",
    i: "[Yod] La Chispa = El eje vertical, la identidad mínima, el punto de conciencia.",
    j: "[Kaph] El Poder	= La mano que moldea, la realización de la voluntad.",
    k: "[Kaph] El Molde = La capacidad de dar forma final a la energía.",
    l: "[Lamed] El Aguijón = La enseñanza, el equilibrio, la ley que dirige el movimiento.",
    m: "[Mem] Las Aguas = La matriz emocional, el inconsciente, el flujo de datos infinitos.",
    n: "[Nun] El Abismo = Lo negativo, la transformación por disolución. (Nigredo).",
    o: "[Ayin] El Ojo = La visión, el círculo completo, la fuente original que todo lo ve.",
    p: "[Pe] La Boca = La palabra manifestada, el Verbo que crea al salir.",
    q: "[Qoph] El Retorno = La parte posterior, el pasado que sostiene el presente, la luz reflejada.",
    r: "[Resh] La Cabeza = La consciencia solar, la resistencia de la tierra que permite el crecimiento.",
    s: "[Shin] El Fuego = La transformación radical, la energía que consume y transmuta.",
    t: "[Tav] El Sello = El final de la obra, la cruz del equilibrio, la firma de la creación.",
    u: "[Vau] La Conexión = El canal de descenso de la luz a la materia.",
    v: "[Vav] La Manifestación = La visibilidad de la idea en el mundo físico.",
    w: "[Doble Vav]	La duplicidad de la fuerza = la red que sostiene la realidad compleja.",
    x: "El Cruce =  El punto de encuentro entre lo divino y lo humano. La incógnita.",
    y: "La Semilla = La potencia pura que espera el momento de brotar.",
    z: "[Zayin] La Espada = La discriminación, el corte que separa la verdad de la ilusión.",
    0: "Potencial = causa no manifestada, el inicio, la oportunidad.",
    1: "Unidad = enfoque, singularidad, concentración en un punto.",
    2: "Golpe = aplicación de fuerza, la acción de impacto",
    3: "Acción Dirigida = éxito, uso eficaz de recursos.",
    4: "El valor = el objetivo, el recurso.",
    5: "Error = falla de ejecución, desperdicio de recurso.",
    6: "El 'Yo' = entero propio, mi capacidad, lo interno.",
    7: "Fuerza Crítica = herramienta de poder, el agente.",
    8: "Intercambio = flujo, negociación, el proceso de vínculo.",
    9: "El 'otro' = complemento, el socio, lo externo."
}

const g2 = [
    '|', '@', '#', '~', '€', '¬', '!', '"', '·', '$', '%', '&', '/', '(', ')', '=', '?',
    '¿', '?', '`', '[', ']', '◄', '↕', '‼', '¶', '§', '▬', '↨', '↑', '↓', '→', '←', '∟', '↔',
    '▲', '▼', '╚', '╔', '╩', '╦', '╠', '═', '╬', '¤', 'ð', 'Ð', 'Ê', 'Ë', 'È', 'ı', 'Í', 'Î',
    'Ï', '┘', '┌', '█', '▄', '¦', 'Ì', '¼', '×', 'ê', '{', '}', '.', ',', '-', 'ñ', '+', '*',
    '♣', '♠', '•', '◘', '○', '☺', '☻', '♥', '♀', '♪', '♫', '☼', '►', '◄'
]

const g1 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const r = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

const securePassword = () => {
    let res = ''
    for (let i = 0; i <= 50; i++) {
        const seed = r(1, 4)
        if (seed == 1) {
            const rr = r(0, letras.length);
            res += d[rr]
        }
        if (seed == 2) {
            const rr = r(0, g1.length);
            password += g1[rr]
        }
        if (seed == 3 || seed == 4) {
            const rr = r(0, g2.length);
            password += g2[rr]

        }
    }
    console.log(password)
}
const s = (str) => {
    return str.split('').reduce((acc, it) =>
        acc += d.indexOf(it), 0)
}


const p = () => {
    const g = ['macho', 'hembra'][r(0, 1)]
    const f = r(0, 1) == 0 ? false : true
    const p = f ? 'no picar' : 'picar!'
    const d = Date.now().toString()[8]
    console.log('#########################')
    console.log('parece que algo te ataca!')
    console.log('parece ser un insecto ', g)
    console.log('esta vez eligió ', p)
    if (!f) console.log('con un daño de ', d, '!')
    if (!f) console.log('tus puntos de salud quedan en ', 999999999999999999999 - Number(d))
    console.log('#########################')

}

const g = (p) => p.split('').reduce((acc, it) => [...acc, [it.toUpperCase(), q[it.toLowerCase()]]], [])

const x = (n, l = []) => {
    if (typeof n !== 'string') return '!string'
    if (n[0] === '0') { l.push('A'); return x(n.slice(1), l) }
    if (n.length === 0) return l.join('')
    for (let i = n.length; true; i--) {
        const r = n.slice(0, i)
        if (Number(r) <= 25 && r.length <= 2) {
            l.push(d[Number(r)].toUpperCase())
            return x(n.slice(i), l)
        }

    }
}

const b = (t) => {
    let r = []
    t.split('').forEach(e => r.push(d.indexOf(e)))
    return { a: r, n: r.join('') }
}

const binarioTest = (t) => {
    const h = (v, e = [], f) => {
        for (let j = 0; true; j++) {
            let z = Math.pow(2, j)
            if (z > v) {
                e.push(j - 1)
                break
            }
        }
    }
    const m = t.split('').map(b => b.charCodeAt())
    for (let i = 0; i < m.length; i++) {
        let r = m[i]

    }
}

const herramientas = {
    securePassword,
    binarioTest,
    d,
    b,
    r,
    s,
    p,
    x
}

document.addEventListener('DOMContentLoaded', () => {
    console.log("###### herramientas ######");
})

window.herramientas = herramientas;