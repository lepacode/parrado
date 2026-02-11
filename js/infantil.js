const PROMO_NINOS_BASE = 190000;
const PRECIO_GRANDE = 33900;

const DATA_ADICIONALES = [
    { id: 'ext1', nombre: 'Extensión Animación (1h)', precio: 25000 },
    { id: 'ext2', nombre: 'Extensión Animación (2h)', precio: 40000 },
    { id: 'extra_sang', nombre: 'Adic. Sándwiches J/Q o Ternera', precio: 89000 },
    { id: 'extra_piz', nombre: 'Adic. Sándwiches + Pizzas', precio: 125000 },
    { id: 'dj', nombre: 'DJ (Incluye Pantalla - 4hs)', precio: 50000 }
];

const state = {
    nombre: '',
    fecha: '',
    whatsapp: '',
    ninos: 0,
    grandes: 0,
    adicionales: [],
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
    ninos: document.getElementById('input__ninos'),
    grandes: document.getElementById('input__grandes')
};

const display = {
    grid_adicionales: document.getElementById('grid__adicionales'),
    total__final: document.getElementById('total__final'),
    total__breakdown: document.getElementById('total__breakdown'),
    btn__whatsapp: document.getElementById('btn__whatsapp')
};

const fmt = (num) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(num);

function init() {
    DATA_ADICIONALES.forEach(a => {
        const card = createCard(a.nombre, a.precio);
        card.onclick = () => toggleAdicional(a.id, card);
        display.grid_adicionales.appendChild(card);
    });
    updateUI();
}

function createCard(nombre, precio) {
    const div = document.createElement('div');
    div.className = 'tarjeta';
    div.innerHTML = `
                <div class="tarjeta__header">
                    <div class="tarjeta__check">
                        <svg class="tarjeta__check_icon" viewBox="0 0 24 24"><path d="M20 6L9 17L4 12"></path></svg>
                    </div>
                    <div class="tarjeta__info">
                        <span class="tarjeta__nombre">${nombre}</span>
                        <div class="tarjeta__precio">${fmt(precio)}</div>
                    </div>
                </div>
            `;
    return div;
}

function toggleAdicional(id, el) {
    const idx = state.adicionales.indexOf(id);
    if (idx > -1) {
        state.adicionales.splice(idx, 1);
        el.classList.remove('tarjeta--seleccionada');
    } else {
        state.adicionales.push(id);
        el.classList.add('tarjeta--seleccionada');
    }
    updateUI();
}

function validate() {
    state.errors.nombre = state.nombre.trim().length === 0;
    document.getElementById('error__nombre').innerText = state.errors.nombre ? 'El nombre es obligatorio' : '';

    state.errors.fecha = state.fecha === '';
    document.getElementById('error__fecha').innerText = state.errors.fecha ? 'La fecha es obligatoria' : '';

    const telTrim = state.whatsapp.toString();
    if (telTrim.length < 10) {
        state.errors.whatsapp = true;
        document.getElementById('error__whatsapp').innerText = 'Número incompleto (3815...)';
    } else {
        state.errors.whatsapp = false;
        document.getElementById('error__whatsapp').innerText = '';
    }

    state.errors.invitados = (state.ninos + state.grandes) <= 0;
    document.getElementById('error__invitados').innerText = state.errors.invitados ? 'Mínimo 1 invitado total' : '';

    const formOk = !state.errors.nombre && !state.errors.fecha && !state.errors.whatsapp && !state.errors.invitados;
    document.getElementById('sec__detalle').setAttribute('aria-disabled', !formOk);

    return formOk;
}

function updateUI() {
    const formOk = validate();

    // Lógica: La promo de niños es base $190k por los primeros 20. 
    // Si hay más de 20, calculamos el proporcional (9500 x niño).
    let totalNinos = 0;
    if (state.ninos > 0) {
        totalNinos = Math.max(PROMO_NINOS_BASE, state.ninos * 9500);
    }

    const totalGrandes = state.grandes * PRECIO_GRANDE;

    const subtotalAdds = state.adicionales.reduce((sum, id) => {
        const add = DATA_ADICIONALES.find(a => a.id === id);
        return sum + (add ? add.precio : 0);
    }, 0);

    const total = totalNinos + totalGrandes + subtotalAdds;

    display.total__final.innerText = fmt(total);
    display.total__breakdown.innerText = `${state.ninos} Niños / ${state.grandes} Grandes`;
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
inputs.ninos.oninput = (e) => { state.ninos = parseInt(e.target.value) || 0; updateUI(); };
inputs.grandes.oninput = (e) => { state.grandes = parseInt(e.target.value) || 0; updateUI(); };

display.btn__whatsapp.onclick = () => {
    let msg = `*PRESUPUESTO LA ESQUIU (FULL NIÑOS)*\n`;
    msg += `--------------------------------\n`;
    msg += `👤 *Cliente:* ${state.nombre}\n`;
    msg += `📅 *Fecha:* ${state.fecha}\n`;
    msg += `📱 *WhatsApp:* ${state.whatsapp}\n`;
    msg += `👥 *Invitados:* ${state.ninos} Niños / ${state.grandes} Grandes\n`;
    msg += `--------------------------------\n`;
    msg += `🎈 *Servicio:* INFANTIL FULL NIÑOS\n`;

    if (state.adicionales.length > 0) {
        const addsNames = state.adicionales.map(id => DATA_ADICIONALES.find(a => a.id === id).nombre);
        msg += `➕ *Adicionales:* ${addsNames.join(', ')}\n`;
    }

    msg += `--------------------------------\n`;
    msg += `💰 *TOTAL FINAL:* ${display.total__final.innerText}\n`;
    msg += `--------------------------------\n`;
    msg += `_Presupuesto generado para La Esquiu Social & Eventos_`;

    const encoded = encodeURIComponent(msg);
    window.location.href = `https://wa.me/543812183200?text=${encoded}`;
};

init();