// Configuración inicial (se puede cambiar luego)
const PRECIO_BASE = 0;
const PRECIO_SALON = 600000;
const LIMITE_BONIF = 100;

const state = {
    nombre: '',
    fecha: '',
    whatsapp: '',
    invitados: 0,
    errors: {
        nombre: false,
        fecha: false,
        whatsapp: false,
        invitados: false
    }
};

const inputs = {
    nombre: document.getElementById('input__nombre'),
    fecha: document.getElementById('input__fecha'),
    whatsapp: document.getElementById('input__whatsapp'),
    invitados: document.getElementById('input__invitados')
};

const display = {
    badge__promo: document.getElementById('badge__promo'),
    info__alquiler: document.getElementById('info__alquiler'),
    total__final: document.getElementById('total__final'),
    total__invitados: document.getElementById('total__invitados_display'),
    btn__whatsapp: document.getElementById('btn__whatsapp'),
    sec_opciones: document.getElementById('sec__opciones')
};

const fmt = (num) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(num);

function validate() {
    state.errors.nombre = state.nombre.trim().length === 0;
    state.errors.fecha = state.fecha === '';
    state.errors.whatsapp = state.whatsapp.toString().length < 10;
    state.errors.invitados = state.invitados <= 0;

    const formOk = !state.errors.nombre && !state.errors.fecha && !state.errors.whatsapp && !state.errors.invitados;
    display.sec_opciones.setAttribute('aria-disabled', !formOk);

    return formOk;
}

function updateUI() {
    const formOk = validate();

    const salonBonificado = state.invitados >= LIMITE_BONIF;
    const precioSalonActual = salonBonificado ? 0 : PRECIO_SALON;
    const total = (PRECIO_BASE * state.invitados) + precioSalonActual;

    if (salonBonificado) {
        display.info__alquiler.style.display = 'none';
        display.badge__promo.style.display = 'flex';
    } else {
        display.info__alquiler.style.display = 'block';
        display.badge__promo.style.display = 'none';
    }

    display.total__final.innerText = fmt(total);
    display.total__invitados.innerText = `${state.invitados} invitados`;
    display.btn__whatsapp.disabled = !formOk;
}

inputs.nombre.oninput = (e) => { state.nombre = e.target.value; updateUI(); };
inputs.fecha.oninput = (e) => { state.fecha = e.target.value; updateUI(); };
inputs.whatsapp.oninput = (e) => {
    let val = e.target.value.toString();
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
    let msg = `*PRESUPUESTO LA ESQUIU (SOLAPA 1)*\n`;
    msg += `👤 *Cliente:* ${state.nombre}\n`;
    msg += `📅 *Fecha:* ${state.fecha}\n`;
    msg += `💰 *TOTAL FINAL:* ${display.total__final.innerText}\n`;
    const encoded = encodeURIComponent(msg);
    window.location.href = `https://wa.me/543812183200?text=${encoded}`;
};