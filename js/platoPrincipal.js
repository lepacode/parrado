// DATOS ESTATICO
const DATA = {
    recepcion: [
        "Pierna de Cerdo en panes y salsas",
        "Tacos (Carne y Pollo)",
        "Fondeau de Quesos",
        "Isla de Pastas",
        "Cazuela Pollo",
        "Cazuela de Humita",
        "Mini Burguer",
        "Super Panchos",
        "Media Mesa Arabe",
        "Albondigas en Salsas",
        "Chorizo a la Pomorola",
        "Tabla de Pizzas"
    ],
    platos: [
        {
            id: 'pollo',
            nombre: 'POLLO',
            precio: 57500,
            secciones: [
                { t: 'ENTRADA:', items: ['Empanadas de pollo y carne'] },
                { t: 'PLATO PRINCIPAL:', items: ['Pollo relleno (Mix de verduras con Jamón, Queso) c/papas rústicas.'] },
                { t: 'POSTRE:', items: ['Copa Helada con colchón de Frutas'] }
            ]
        },
        {
            id: 'carne',
            nombre: 'CARNE',
            precio: 65000,
            secciones: [
                { t: 'ENTRADA:', items: ['Sandwiches de Migas (3 VARIEDADES CLÁSICOS)', 'Empanadas de carne y pollo'] },
                { t: 'PLATO PRINCIPAL:', items: ['Bife de Lomo con papas a la crema y Verduras Salteadas', 'Asado (Consultar modificaciones de el Presupuesto en Gral.)'] },
                { t: 'POSTRE:', items: ['Copa Helada con colchón de Frutas'] }
            ]
        }
    ],
    adicionales: [
        { id: 'isla', nombre: 'Islas en el Patio', precio: 130000 }
    ],
    madrugadores: [
        { id: 'pizzas', nombre: '100 Pizzas', precio: 160000 },
        { id: 'milas', nombre: 'Mini Milanesas', precio: 300000 }
    ]
};

// ESTADO GLOBAL
const state = {
    nombre: '',
    fecha: '',
    whatsapp: '',
    invitados: 0,
    recepcion: [],
    plato: null,
    adicionales: [],
    errors: {
        nombre: false,
        fecha: false,
        whatsapp: false,
        invitados: false
    }
};

// DOM ELEMENTS
const inputs = {
    nombre: document.getElementById('input__nombre'),
    fecha: document.getElementById('input__fecha'),
    whatsapp: document.getElementById('input__whatsapp'),
    invitados: document.getElementById('input__invitados')
};

const grids = {
    recepcion: document.getElementById('grid__recepcion'),
    plato: document.getElementById('grid__plato'),
    adicionales: document.getElementById('grid__adicionales'),
    madrugadores: document.getElementById('grid__madrugadores')
};

const display = {
    count_recepcion: document.getElementById('count__recepcion'),
    badge__promo: document.getElementById('badge__promo'),
    info__alquiler: document.getElementById('info__alquiler'),
    total__final: document.getElementById('total__final'),
    total__invitados: document.getElementById('total__invitados_display'),
    btn__whatsapp: document.getElementById('btn__whatsapp')
};

// HELPERS
const fmt = (num) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(num);

// RENDER INICIAL
function init() {
    // Render Recepcion
    DATA.recepcion.forEach(item => {
        const card = createCard(item);
        card.onclick = () => toggleRecepcion(item, card);
        grids.recepcion.appendChild(card);
    });

    // Render Platos
    DATA.platos.forEach(p => {
        const card = createCard(p.nombre, p.precio, p.secciones);
        card.onclick = () => selectPlato(p.id, card);
        grids.plato.appendChild(card);
    });

    // Render Adicionales
    DATA.adicionales.forEach(a => {
        const card = createCard(a.nombre, a.precio, [], true);
        card.onclick = () => toggleAdicional(a.id, card);
        grids.adicionales.appendChild(card);
    });

    // Render Madrugadores
    DATA.madrugadores.forEach(m => {
        const card = createCard(m.nombre, m.precio, [], true);
        card.onclick = () => toggleAdicional(m.id, card);
        grids.madrugadores.appendChild(card);
    });

    updateUI();
}

function createCard(nombre, precio = null, secciones = [], compacta = false) {
    const div = document.createElement('div');
    div.className = `tarjeta ${compacta ? 'tarjeta--compacta' : ''}`;

    let html = `
                <div class="tarjeta__header">
                    <div class="tarjeta__check">
                        <svg class="tarjeta__check_icon" viewBox="0 0 24 24"><path d="M20 6L9 17L4 12"></path></svg>
                    </div>
                    <div class="tarjeta__info">
                        <span class="tarjeta__nombre">${nombre}</span>
                        ${precio ? `<div class="tarjeta__precio">${fmt(precio)}</div>` : ''}
                    </div>
                </div>
            `;

    if (secciones.length > 0) {
        secciones.forEach(sec => {
            html += `<span class="tarjeta__seccion_t">${sec.t}</span>`;
            html += `<ul class="tarjeta__detalle_lista">`;
            sec.items.forEach(i => html += `<li class="tarjeta__detalle_item">${i}</li>`);
            html += `</ul>`;
        });
    }

    div.innerHTML = html;
    return div;
}

// LOGICA DE SELECCION
function toggleRecepcion(item, el) {
    const index = state.recepcion.indexOf(item);
    if (index > -1) {
        state.recepcion.splice(index, 1);
        el.classList.remove('tarjeta--seleccionada');
    } else if (state.recepcion.length < 3) {
        state.recepcion.push(item);
        el.classList.add('tarjeta--seleccionada');
    }
    updateUI();
}

function selectPlato(id, el) {
    state.plato = id;
    Array.from(grids.plato.children).forEach(c => c.classList.remove('tarjeta--seleccionada'));
    el.classList.add('tarjeta--seleccionada');
    updateUI();
}

function toggleAdicional(id, el) {
    const index = state.adicionales.indexOf(id);
    if (index > -1) {
        state.adicionales.splice(index, 1);
        el.classList.remove('tarjeta--seleccionada');
    } else {
        state.adicionales.push(id);
        el.classList.add('tarjeta--seleccionada');
    }
    updateUI();
}

// VALIDACIONES
function validate() {
    // Nombre
    state.errors.nombre = state.nombre.trim().length === 0;
    document.getElementById('error__nombre').innerText = state.errors.nombre ? 'El nombre es obligatorio' : '';

    // Fecha
    state.errors.fecha = state.fecha === '';
    document.getElementById('error__fecha').innerText = state.errors.fecha ? 'La fecha es obligatoria' : '';

    // WhatsApp
    const telTrim = state.whatsapp.toString();
    if (telTrim.length === 0) {
        state.errors.whatsapp = true;
        document.getElementById('error__whatsapp').innerText = 'Ingrese el número';
    } else if (telTrim.startsWith('0') || telTrim.startsWith('15')) {
        state.errors.whatsapp = true;
        document.getElementById('error__whatsapp').innerText = 'No incluya el 0 ni el 15';
    } else if (telTrim.length < 10) {
        state.errors.whatsapp = true;
        document.getElementById('error__whatsapp').innerText = 'Número incompleto (Ej: 3815...)';
    } else {
        state.errors.whatsapp = false;
        document.getElementById('error__whatsapp').innerText = '';
    }

    // Invitados
    state.errors.invitados = state.invitados <= 0;
    document.getElementById('error__invitados').innerText = state.errors.invitados ? 'Mínimo 1 invitado' : '';

    const formOk = !state.errors.nombre && !state.errors.fecha && !state.errors.whatsapp && !state.errors.invitados;

    // Bloqueo de secciones
    ['sec__recepcion', 'sec__plato', 'sec__incluye'].forEach(id => {
        document.getElementById(id).setAttribute('aria-disabled', !formOk);
    });

    return formOk;
}

// UPDATE UI & CALC
function updateUI() {
    const formOk = validate();

    display.count_recepcion.innerText = `${state.recepcion.length} / 3`;

    // Calcular Precios
    const platoObj = DATA.platos.find(p => p.id === state.plato);
    const precioTarjeta = platoObj ? platoObj.precio : 0;
    const subtotalTarjetas = precioTarjeta * state.invitados;

    const salonBonificado = state.invitados >= 100;
    const precioSalon = salonBonificado ? 0 : 600000;

    const subtotalAdicionales = state.adicionales.reduce((sum, id) => {
        const add = [...DATA.adicionales, ...DATA.madrugadores].find(a => a.id === id);
        return sum + (add ? add.precio : 0);
    }, 0);

    const total = subtotalTarjetas + precioSalon + subtotalAdicionales;

    // Mostrar en Footer
    // display.val__tarjeta.innerText = fmt(precioTarjeta); // Removido para coincidir con el diseño simple del footer


    if (salonBonificado) {
        display.info__alquiler.style.display = 'none';
        display.badge__promo.style.display = 'flex';
    } else {
        display.info__alquiler.style.display = 'block';
        display.badge__promo.style.display = 'none';
    }

    display.total__final.innerText = fmt(total);
    display.total__invitados.innerText = `${state.invitados} invitados`;

    // Button state
    const ready = formOk && state.plato !== null && state.recepcion.length > 0;
    display.btn__whatsapp.disabled = !ready;
}

// LISTENERS
inputs.nombre.oninput = (e) => { state.nombre = e.target.value; updateUI(); };

inputs.fecha.oninput = (e) => { state.fecha = e.target.value; updateUI(); };

inputs.whatsapp.oninput = (e) => {
    let val = e.target.value.toString();
    // Sanitizar: no permitir empezar con 0 o 15
    if (val.startsWith('0')) val = val.substring(1);
    if (val.startsWith('15')) val = val.substring(2);
    e.target.value = val;
    state.whatsapp = val;
    updateUI();
};

inputs.invitados.oninput = (e) => {
    state.invitados = parseInt(e.target.value) || 0;
    updateUI();
};

display.btn__whatsapp.onclick = () => {
    const platoObj = DATA.platos.find(p => p.id === state.plato);
    const salonTxt = state.invitados >= 100 ? '*BONIFICADO*' : '$600.000';

    let msg = `*PRESUPUESTO LA ESQUIU (PLATO PRINCIPAL)*\n`;
    msg += `--------------------------------\n`;
    msg += `👤 *Cliente:* ${state.nombre}\n`;
    msg += `📅 *Fecha:* ${state.fecha}\n`;
    msg += `📱 *WhatsApp:* ${state.whatsapp}\n`;
    msg += `👥 *Invitados:* ${state.invitados}\n`;
    msg += `--------------------------------\n`;
    msg += `🍽️ *Menú ELEGIDO:* ${platoObj.nombre}\n`;
    msg += `🥗 *Recepción:* ${state.recepcion.join(', ')}\n`;

    if (state.adicionales.length > 0) {
        const allAdds = [...DATA.adicionales, ...DATA.madrugadores];
        const addsNames = state.adicionales.map(id => allAdds.find(a => a.id === id).nombre);
        msg += `➕ *Adicionales:* ${addsNames.join(', ')}\n`;
    }

    msg += `--------------------------------\n`;
    msg += `🏠 *Salón (Alquiler):* ${salonTxt}\n`;
    msg += `💳 *Tarjeta Individual:* ${fmt(platoObj.precio)}\n`;
    msg += `💰 *TOTAL FINAL:* ${display.total__final.innerText}\n`;
    msg += `--------------------------------\n`;
    msg += `_Presupuesto generado para La Esquiu Social & Eventos_`;

    const encoded = encodeURIComponent(msg);
    window.location.href = `https://wa.me/543812183200?text=${encoded}`;
};

// RUN
init();