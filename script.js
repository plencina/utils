var color, root, data
const d = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
const kd = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'v', 'x', 'y', 'z']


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

const s = (str, f) => {
    return str.trim().split('').reduce((acc, it) =>
        acc += (f.indexOf(it) != -1 ? f.indexOf(it) : 'fake'), 0)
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
    if (!f) console.log('tus puntos de salud quedan en ', 999 - Number(d))
    console.log('#########################')

}

const g = (p) => p.split('').reduce((acc, it) => [...acc, [it.toUpperCase(), q[it.toLowerCase()]]], [])

const x = (n, f, l = []) => {
    if (typeof n !== 'string') return 'solo texto'
    if (n[0] === '0') { l.push('A'); return x(n.slice(1), f, l) }
    if (n.length === 0) return l.join('')
    for (let i = n.length; true; i--) {
        const r = n.slice(0, i)
        if (Number(r) < f.length && r.length <= 2) {
            l.push(f[Number(r)].toUpperCase())
            return x(n.slice(i), f, l)
        }
    }
}

const b = (t) => {
    let r = []
    t.split('').forEach(e => r.push(d.indexOf(e)))
    return { a: r, n: r.join('') }
}

// 23/8/2026

const w = (s, d = []) => {
    if (s === 0) return d
    for (let j = 0; true; j++) {
        let z = Math.pow(2, j)
        if (z > s) {
            d.push(j - 1)
            s -= Math.pow(2, j - 1)
            return w(s, d)
        }
    }
}

const binarioTest = (t, d = []) => {
    const m = t.split('').map(b => Number(b.charCodeAt()))
    for (let i = 0; i < m.length; i++) {
        const indexes = w(m[i])
        const result = '0'.repeat(Math.max(...indexes) + 1).split('').map((_, i) => indexes.includes(i) ? 1 : 0).reverse().join('')
        d.push(result)
    }
    return d
}


function IV() {
    this.s = () => this.o.reduce((acc, element) => acc += element[1], 0)
    this.n = (x) => { this.t(this.o.filter(r => x != r[0])); return true }
    this.t = (d) => { localStorage.setItem('iv', JSON.stringify(d)) }
    this.o = JSON.parse(localStorage.getItem('iv') || '[]')
    this.d = (s, r) => {
        this.o.push([crypto.randomUUID(), s, r, Date.now()])
        this.t(this.o)
        return this.s()
    }
    this.l = (q) => {
        const z = this.o.sort((a, b) => parseInt(a[3]) - parseInt(b[3]))
        const h = q ? q : this.o.length
        for (let i = 0; i < h; i++) {
            console.log(z[i])
        }
        return z.length
    }
}


const getXY = (id) => {
    const { left, top, width, height } = document.getElementById(id).getBoundingClientRect()
    return { x: Math.round(left + width / 2), y: Math.round(top + height / 2) }
}

const getLines = (element1, element2) => {
    const x = element1.x < element2.x ? (element2.x - element1.x) / 2 : (element1.x - element2.x) / 2
    const y = element1.y < element2.y ? (element2.y - element1.y) / 2 : (element1.y - element2.y) / 2
    return { x, y }
}

const _drawLines = (element1, element2) => {
    // dibuja recto desde y pero no por x
    const lxy = getLines(element1, element2)
    context_2d.moveTo(element1.x, element1.y)
    context_2d.lineTo(element1.x, element1.y + lxy.y)
    context_2d.lineTo(element2.x, element1.y + lxy.y)
    context_2d.lineTo(element2.x, element2.y)
    context_2d.stroke()
}

var context2d, result, numberResult, textResult

/*
function updateCanvasFrame() {
    canvas = document.querySelector('canvas')
    canvas.height = window.innerHeight
    canvas.width = window.innerWidth
}
*/

function getContext2d() {
    canvas = document.querySelector('canvas')
    canvas.height = window.innerHeight
    canvas.width = window.innerWidth
    return canvas.getContext('2d')
}

function appendRecipient(container_id) {
    const container = document.getElementById(container_id)
    const recipient = document.createElement('div')
    const id = crypto.randomUUID()
    recipient.setAttribute('class', 'recipient')
    recipient.setAttribute('id', id)
    container.appendChild(recipient);
    return id
}

function appendSymbol(recipient_id, pos, letter) {
    const recipient = document.getElementById(recipient_id)
    const element = document.createElement('p')
    const id = crypto.randomUUID()
    element.setAttribute('class', `symbol pos_${pos}`)
    element.setAttribute('id', id)
    element.innerText = letter
    recipient.appendChild(element)
    return id
}

document.addEventListener('DOMContentLoaded', () => {
    root = document.getElementById('root')
    console.log("D EK LQ RY Z");
    const buttonXY = document.getElementById('xy')
    const buttonZ = document.getElementById('z')

    buttonZ.addEventListener('click', () => {
        const div = document.createElement('div')
        div.setAttribute('class', 'practice')
        const input = document.createElement('input')
        const test = document.createElement('p')
        const btn = document.createElement('button')
        btn.setAttribute('class', 'button')
        div.appendChild(input)
        div.appendChild(test)
        div.appendChild(btn)
        root.appendChild(div)
        let result;

        const calculate = () => {
            const a = Math.floor(Math.random() * 23)
            const b = Math.floor(Math.random() * 23)
            const c = Math.random() - 0.5
            result = c ? a + b : a < b ? b - a : a - b
            test.innerText = `${a} ${c ? '+' : '-'} ${b}`
            input.value = ''
            input.focus()
        }
        btn.addEventListener('click', () => {
            if (!input.value) {
                calculate()
            } else {
                const value = parseInt(input.value)
                if (value != result) {
                    input.focus()
                } else {
                    calculate()
                }
            }
        })
    })

    const context_2d = getContext2d()
    const recipients = []
    const symbols_ids = []

    const drawLines = (array, color = 'gray', width = 1) => {
        const ids = array.map(letter => symbols_ids.filter(id_letter => id_letter[1] === letter)[0][0])
        context_2d.strokeStyle = color;
        context_2d.lineWidth = width;
        context_2d.beginPath()

        for (const i in ids) {
            const { x, y } = getXY(ids[i])
            i === 0 ? context_2d.moveTo(x, y) : context_2d.lineTo(x, y)
        }
        context_2d.stroke()
    }

    window.addEventListener('resize', () => drawLines(kd))

    const addVData = () => {
        const paragraph = document.createElement('p')
        paragraph.setAttribute('id', 'v')
        root.appendChild(paragraph)
        return paragraph
    }

    const addInput = (target) => {
        const input = document.createElement('input')
        input.setAttribute('id', 'input')
        input.addEventListener('change', (e) => {

            const value = e.target.value.toLowerCase().trim()
            if (value === '') {
                context_2d.clearRect(0, 0, window.innerWidth, window.innerHeight)
                drawLines(kd)
            }
            const isText = isNaN(value[0])
            if (isText) {
                numberResult = s(value, kd).toString()
                textResult = x(numberResult, kd)
                result = `${value.toUpperCase()} - ${numberResult} - ${textResult}`
                drawLines(value.split(''), 'red', 2)
                drawLines(textResult.toLowerCase().split(''), 'blue', 2)
            } else {
                textResult = x(value, kd)
                numberResult = s(textResult.toLowerCase(), kd)
                drawLines(textResult.toLowerCase().split(''), 'blue', 2)
                result = `${value.toUpperCase()} - ${textResult} - ${numberResult}`
            }
            target.innerText = result

            for (let index in symbols_ids) {
                const [id, symbol] = symbols_ids[index]
                const element = document.getElementById(id)
                if (value.includes(symbol)) {
                    if (!element.classList.contains('active')) element.classList.add('active')
                } else {
                    element.classList.remove('active')
                }
                if (textResult.toLowerCase().includes(symbol)) {
                    if (!element.classList.contains('result')) element.classList.add('result')
                } else {
                    element.classList.remove('result')
                }
            }
        })
        root.appendChild(input)
        input.focus()
    }

    buttonXY.addEventListener('click', () => {
        addInput(addVData())
        for (let i = 0; i < kd.length; i++) {

            const limit = recipients.length > 1 ? 4 : 5
            let recipient_id = recipients[recipients.length - 1]
            if (!recipient_id) {
                const id = appendRecipient('root')
                recipients.push(id)
                recipient_id = id
            }
            const itemsqt = document.getElementById(recipient_id).childElementCount
            if (itemsqt >= limit) {
                const id = appendRecipient('root')
                recipients.push(id)
            }
            const id = appendSymbol(recipient_id, limit == 5 ? itemsqt : itemsqt + 1, kd[i].toUpperCase())
            symbols_ids.push([id, kd[i]])
        }

        drawLines(kd)
    })
})

window.herramientas = {
    securePassword,
    binarioTest,
    d,
    b,
    r,
    s,
    p,
    x
}


const isNotWork = () => {
    // appendChild al elemento root para hacer el diagrama de flujos 
    /*
                <div class="flex-x">
                <div class="element" id="c1"></div>
            </div>
            <div class="flex-x" id="bottom">
            </div>
 
                const bottom = document.getElementById('bottom')
                for (let i = 0; i < 2; i++) {
                    const b = document.createElement('div')
                    b.setAttribute('class', 'element')
                    b.setAttribute('id', `e${i}`)
                    bottom.appendChild(b)
                    ids.push(`e${i}`)
                }
                const element1 = getXY('c1')
                for (let id of ids) {
                    const element2 = getXY(id)
                    drawLines(element1, element2)
                }
            })
 
            */
}