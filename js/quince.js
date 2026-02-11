const RECEPCION_OPCIONES = ["Isla de Pastas", "Cazuela Pollo", "Cazuela de Humita", "Pierna de Cerdo", "Mini Burguer", "Tacos", "Fondeau de Quesos", "Super Panchos", "Media Mesa Arabe", "Albondigas", "Chorizo Pomorola", "Tabla de Pizzas"];
const ADOLESCENTES_OPCIONES = [
    { id: 'ado_1', txt: "Barra + Palito Helado", precio: 23000 },
    { id: 'ado_2', txt: "Barra + Palito Helado + Pizza", precio: 27500 },
    { id: 'ado_3', txt: "Barra + Palito Helado + Pizza + M.Burguer", precio: 33500 },
    { id: 'ado_4', txt: "Barra + Copa Helada + Milanesa", precio: 41000 }
];
const MAYORES_OPCIONES = [
    {
        id: 'may_pollo',
        txt: "Menú Pollo Relleno",
        secciones: [
            { titulo: "ENTRADA", items: ["Empanadas de carne y de pollo"] },
            { titulo: "PLATO PRINCIPAL", items: ["Pollo relleno (Mix de verduras con Jamón, Queso) c/papas rústicas."] },
            { titulo: "POSTRE", items: ["Copa Helada con colchón de Frutas"] }
        ],
        precio: 49500
    },
    {
        id: 'may_carne',
        txt: "Menú Bife de Lomo / Asado",
        secciones: [
            { titulo: "ENTRADA", items: ["Sándwiches de Migas (Variedades)", "Empanadas de carne y pollo"] },
            { titulo: "PLATO PRINCIPAL", items: ["Bife de Lomo con papas a la crema y Verduras Salteadas", "Asado (Consultar modificaciones del presupuesto en gral.)"] },
            { titulo: "POSTRE", items: ["Copa Helada con colchón de Frutas"] }
        ],
        precio: 56000
    }
];
const ADICIONALES = [
    { id: 'extra_isla', txt: "Islas en el Patio", precio: 130000 }
];
const MADRUGADORES = [
    { id: 'extra_pizzas', txt: "100 Pizzas", precio: 160000 },
    { id: 'extra_milas', txt: "Mini Milanesas", precio: 300000 }
];

const state = {
    nombre: '',
    fecha: '',
    whatsapp: '',
    adolescentes: 0,
    adultos: 0,
    recepcion: [],
    ado_seleccion: null,
    may_seleccion: null,
    extras: []
};

function crearOpcion(titulo, precio, listaItems = [], secciones = []) {
    const div = document.createElement('div');
    div.className = 'opcion';

    let contenidoDetalle = '';

    if (secciones.length > 0) {
        contenidoDetalle = secciones.map(sec => `
                    <span class="detalle__seccion-titulo">${sec.titulo}:</span>
                    <ul class="detalle__lista">
                        ${sec.items.map(i => `<li class="detalle__item">${i}</li>`).join('')}
                    </ul>
                `).join('');
    } else if (listaItems.length > 0) {
        contenidoDetalle = `<ul class="detalle__lista">` + listaItems.map(i => `<li class="detalle__item">${i}</li>`).join('') + `</ul>`;
    }

    div.innerHTML = `
                <div class="opcion__header">
                    <div class="checkbox__custom"></div>
                    <div>
                        <span class="opcion__texto">${titulo}</span>
                        ${precio ? `<br><span class="opcion__precio">$${precio.toLocaleString()}</span>` : ''}
                    </div>
                </div>
                ${contenidoDetalle}
            `;
    return div;
}

function render() {
    const gRec = document.getElementById('grid__recepcion');
    RECEPCION_OPCIONES.forEach(item => {
        const d = crearOpcion(item);
        d.onclick = () => {
            const i = state.recepcion.indexOf(item);
            if (i > -1) state.recepcion.splice(i, 1); else if (state.recepcion.length < 3) state.recepcion.push(item);
            actualizar();
        };
        gRec.appendChild(d);
    });

    const gAdo = document.getElementById('grid__adolescentes');
    ADOLESCENTES_OPCIONES.forEach(o => {
        const d = crearOpcion(o.txt, o.precio);
        d.dataset.id = o.id;
        d.onclick = () => { state.ado_seleccion = (state.ado_seleccion === o.id) ? null : o.id; actualizar(); };
        gAdo.appendChild(d);
    });

    const gMay = document.getElementById('grid__mayores');
    MAYORES_OPCIONES.forEach(o => {
        const d = crearOpcion(o.txt, o.precio, [], o.secciones);
        d.dataset.id = o.id;
        d.onclick = () => { state.may_seleccion = (state.may_seleccion === o.id) ? null : o.id; actualizar(); };
        gMay.appendChild(d);
    });

    const gExt = document.getElementById('grid__adicionales');
    ADICIONALES.forEach(o => {
        const d = crearOpcion(o.txt, o.precio);
        d.dataset.id = o.id;
        d.onclick = () => { const i = state.extras.indexOf(o.id); if (i > -1) state.extras.splice(i, 1); else state.extras.push(o.id); actualizar(); };
        gExt.appendChild(d);
    });

    const gMad = document.getElementById('grid__madrugadores');
    MADRUGADORES.forEach(o => {
        const d = crearOpcion(o.txt, o.precio);
        d.dataset.id = o.id;
        d.onclick = () => { const i = state.extras.indexOf(o.id); if (i > -1) state.extras.splice(i, 1); else state.extras.push(o.id); actualizar(); };
        gMad.appendChild(d);
    });
    actualizar(); // Initial update to set lock states
}

function actualizar() {
    const esValido = state.nombre.trim() !== '' && state.fecha !== '' && state.whatsapp.length >= 6 && state.adolescentes > 0 && state.adultos > 0;

    const seccionesALoquear = ['sec__recepcion', 'sec__adolescentes', 'sec__mayores', 'sec__adicionales'];
    seccionesALoquear.forEach(id => {
        document.getElementById(id).classList.toggle('seccion--bloqueada', !esValido);
    });

    // Toggle footer lock state
    document.querySelector('footer').classList.toggle('footer--bloqueado', !esValido);

    document.getElementById('btn_whatsapp').style.opacity = esValido ? '1' : '0.5';
    document.getElementById('btn_whatsapp').style.pointerEvents = esValido ? 'auto' : 'none';

    // Reset selections and totals if not valid
    if (!esValido) {
        state.recepcion = [];
        state.ado_seleccion = null;
        state.may_seleccion = null;
        state.extras = [];
    }

    document.querySelectorAll('#grid__recepcion .opcion').forEach((el, idx) => el.classList.toggle('opcion--seleccionada', state.recepcion.includes(RECEPCION_OPCIONES[idx])));
    document.querySelectorAll('#grid__adolescentes .opcion').forEach(el => el.classList.toggle('opcion--seleccionada', state.ado_seleccion === el.dataset.id));
    document.querySelectorAll('#grid__mayores .opcion').forEach(el => el.classList.toggle('opcion--seleccionada', state.may_seleccion === el.dataset.id));
    document.querySelectorAll('#grid__adicionales .opcion, #grid__madrugadores .opcion').forEach(el => el.classList.toggle('opcion--seleccionada', state.extras.includes(el.dataset.id)));

    const totalInv = state.adolescentes + state.adultos;
    let sAdo = 0, pAdo = 0; if (state.ado_seleccion) { pAdo = ADOLESCENTES_OPCIONES.find(o => o.id === state.ado_seleccion).precio; sAdo = pAdo * state.adolescentes; }
    let sMay = 0, pMay = 0; if (state.may_seleccion) { pMay = MAYORES_OPCIONES.find(o => o.id === state.may_seleccion).precio; sMay = pMay * state.adultos; }

    document.getElementById('val_ado_total').innerText = `$${sAdo.toLocaleString()}`;
    document.getElementById('val_ado_tarjeta').innerText = `Tarj: $${pAdo.toLocaleString()}`;
    document.getElementById('val_may_total').innerText = `$${sMay.toLocaleString()}`;
    document.getElementById('val_may_tarjeta').innerText = `Tarj: $${pMay.toLocaleString()}`;

    let salon = (totalInv >= 100) ? 0 : 600000;
    const isBonificado = totalInv >= 100;
    document.getElementById('badge__promo').style.display = isBonificado ? 'flex' : 'none';
    document.getElementById('info__alquiler').style.display = isBonificado ? 'none' : 'block';

    let sExt = state.extras.reduce((acc, id) => {
        const item = [...ADICIONALES, ...MADRUGADORES].find(o => o.id === id);
        return acc + (item ? item.precio : 0);
    }, 0);
    const total = sAdo + sMay + salon + sExt;

    document.getElementById('display__total').innerText = `$${total.toLocaleString()}`;
    document.getElementById('display__invitados').innerText = `${totalInv} invitados`;
}

document.getElementById('input__adolescentes').oninput = (e) => { state.adolescentes = parseInt(e.target.value) || 0; actualizar(); };
document.getElementById('input__adultos').oninput = (e) => { state.adultos = parseInt(e.target.value) || 0; actualizar(); };
document.getElementById('input__nombre').oninput = (e) => { state.nombre = e.target.value; actualizar(); };
document.getElementById('input__fecha').oninput = (e) => { state.fecha = e.target.value; actualizar(); };
document.getElementById('input__whatsapp').oninput = (e) => {
    let val = e.target.value;
    // Quitamos el 0 inicial si existe
    if (val.startsWith('0')) val = val.substring(1);
    // Quitamos el 15 si quedó al inicio
    if (val.startsWith('15')) val = val.substring(2);

    e.target.value = val;
    state.whatsapp = val;
    actualizar();
};

document.getElementById('btn_whatsapp').onclick = (e) => {
    e.preventDefault();

    const totalInv = state.adolescentes + state.adultos;
    if (totalInv === 0) {
        alert("Por favor, ingresa la cantidad de invitados.");
        return;
    }

    let msg = `*PRESUPUESTO LA ESQUIU SOCIAL & EVENTOS*\n\n`;
    msg += `👤 *Cliente:* ${state.nombre || 'No especificado'}\n`;
    msg += `📅 *Fecha:* ${state.fecha || 'No especificada'}\n`;
    msg += `📱 *WhatsApp:* ${state.whatsapp || 'No especificado'}\n\n`;
    msg += `👥 *Invitados:* ${totalInv} (${state.adolescentes} Adol. / ${state.adultos} Adultos)\n`;
    msg += `--------------------------------\n`;

    if (state.recepcion.length > 0) {
        msg += `✅ *RECEPCIÓN (Elegidos):*\n- ${state.recepcion.join('\n- ')}\n\n`;
    }

    if (state.ado_seleccion) {
        const opt = ADOLESCENTES_OPCIONES.find(o => o.id === state.ado_seleccion);
        msg += `🍔 *MENÚ ADOLESCENTES:*\n- ${opt.txt} ($${opt.precio.toLocaleString()})\n\n`;
    }

    if (state.may_seleccion) {
        const opt = MAYORES_OPCIONES.find(o => o.id === state.may_seleccion);
        msg += `🍽️ *MENÚ MAYORES:*\n- ${opt.txt} ($${opt.precio.toLocaleString()})\n\n`;
    }

    const allExtras = [...ADICIONALES, ...MADRUGADORES];
    if (state.extras.length > 0) {
        msg += `➕ *ADICIONALES:*\n`;
        state.extras.forEach(id => {
            const extra = allExtras.find(o => o.id === id);
            msg += `- ${extra.txt} ($${extra.precio.toLocaleString()})\n`;
        });
        msg += `\n`;
    }

    const salon = (totalInv >= 100) ? 0 : 600000;
    if (salon > 0) {
        msg += `🏢 *Alquiler Salón:* $${salon.toLocaleString()}\n`;
    } else {
        msg += `🎁 *Salón:* ¡BONIFICADO! ($0)\n`;
    }

    const total = document.getElementById('display__total').innerText;
    msg += `\n💰 *TOTAL PRESUPUESTO: ${total}*\n`;
    msg += `--------------------------------\n`;
    msg += `_Presupuesto sujeto a modificaciones según términos y condiciones._`;

    const encoded = encodeURIComponent(msg);
    const phone = "5493815411429"; // Número de contacto por defecto de La Esquiu o el del cliente si se desea
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
};

window.onload = render;