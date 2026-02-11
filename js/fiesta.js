const PRECIO_TARJETA = 31900;
const PRECIO_SALON = 600000;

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
    btn__whatsapp: document.getElementById('btn__whatsapp')
};

const fmt = (num) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(num);

function validate() {
    state.errors.nombre = state.nombre.trim().length === 0;
    document.getElementById('error__nombre').innerText = state.errors.nombre ? 'El nombre es obligatorio' : '';

    state.errors.fecha = state.fecha === '';
    document.getElementById('error__fecha').innerText = state.errors.fecha ? 'La fecha es obligatoria' : '';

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

    state.errors.invitados = state.invitados <= 0;
    document.getElementById('error__invitados').innerText = state.errors.invitados ? 'Mínimo 1 invitado' : '';

    const formOk = !state.errors.nombre && !state.errors.fecha && !state.errors.whatsapp && !state.errors.invitados;
    document.getElementById('sec__detalle').setAttribute('aria-disabled', !formOk);

    return formOk;
}

function updateUI() {
    const formOk = validate();

    const salonBonificado = state.invitados >= 100;
    const precioSalonActual = salonBonificado ? 0 : PRECIO_SALON;
    const totalTarjetas = PRECIO_TARJETA * state.invitados;
    const total = totalTarjetas + precioSalonActual;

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
    const salonTxt = state.invitados >= 100 ? '*BONIFICADO*' : fmt(PRECIO_SALON);

    let msg = `*PRESUPUESTO LA ESQUIU (FIESTA)*\n`;
    msg += `--------------------------------\n`;
    msg += `👤 *Cliente:* ${state.nombre}\n`;
    msg += `📅 *Fecha:* ${state.fecha}\n`;
    msg += `📱 *WhatsApp:* ${state.whatsapp}\n`;
    msg += `👥 *Invitados:* ${state.invitados}\n`;
    msg += `--------------------------------\n`;
    msg += `✨ *Servicio:* PROMO FIESTA\n`;
    msg += `🍱 *Incluye:* Bocadito, Islas, Lunch en Mesa\n`;
    msg += `🏠 *Salón (Alquiler):* ${salonTxt}\n`;
    msg += `💳 *Tarjeta Individual:* ${fmt(PRECIO_TARJETA)}\n`;
    msg += `💰 *TOTAL FINAL:* ${display.total__final.innerText}\n`;
    msg += `--------------------------------\n`;
    msg += `_Presupuesto generado para La Esquiu Social & Eventos_`;

    const encoded = encodeURIComponent(msg);
    window.location.href = `https://wa.me/543812183200?text=${encoded}`;
};