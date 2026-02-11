// ================= DATOS INICIALES =================

// --- 1. Plato Principal ---
const initial_recepcion_items = [
    "Pierna de Cerdo", "Tacos", "Fondeau de Quesos", "Isla de Pastas",
    "Cazuela Pollo", "Cazuela de Humita", "Mini Burguer", "Super Panchos",
    "Media Mesa Arabe", "Albondigas", "Chorizo Pomorola", "Tabla de Pizzas"
];
const initial_menus = [
    {
        titulo: "POLLO",
        precio: 57500,
        descripcion: "ENTRADA:\nEmpanadas de pollo y carne\n\nPLATO PRINCIPAL:\nPollo relleno (Mix de verduras con Jamón, Queso) c/papas rústicas.\n\nPOSTRE:\nCopa Helada con colchón de Frutas"
    },
    {
        titulo: "CARNE",
        precio: 65000,
        descripcion: "ENTRADA:\nSandwiches de Migas (3 VARIEDADES CLÁSICOS)\nEmpanadas de carne y pollo\n\nPLATO PRINCIPAL:\nBife de Lomo con papas a la crema y Verduras Salteadas\nAsado (Consultar modificaciones del Presupuesto en Gral.)\n\nPOSTRE:\nCopa Helada con colchón de Frutas"
    }
];

// --- 2. Promo Fiesta ---
const promo_bocaditos_data = ["Lengua a la Vinagreta con Panes"];
const promo_islas_data = ["Pierna de Cerdo a la Mediterránea en panes y salsas varias"];
const promo_lunch_mesa_data = ["Empanaditas (Empanadas de carne y pollo)", "Pizzetas: Variedades de Pizzetas Gourmet"];
const promo_condiciones_data = ["Presupuesto valido hasta 01/02/2026", "INCLUYE DJ + PANTALLAS"];

// --- 3. Lunch Premium ---
const lunch_recepcion_data = ["PIERNA DE CERDO", "Cazuela de pollo / Chorizo a la Pomarola", "Albondigas Gourmet"];
const lunch_mesa_data = ["Empanas carne y pollo", "Pizzetas: Variedades de Pizzetas Gourmet"];
const lunch_postre_data = ["Copa helada c/colchon frutas"];
const lunch_condiciones_data = ["Los Precios Incluyen Personal...", "Presupuesto valido HASTA 01/02/2026"];

// --- 4. Infantil ---
const infantil_menu_ninos_data = ["PAPITAS FRITAS", "PALITOS SALADOS", "CHIZITOS", "HAMBURGUESAS", "PALITO HELADO"];
const infantil_juegos_data = ["ANIMACION CON JUEGOS X 2HS", "PELOTERO GRANDE 6X4", "METEGOL"];
const infantil_menu_adultos_data = ["Sandwich de Miga", "Pizzetas", "Empanadas", "RECEPCION: PIERNA DE CERDO"];
const infantil_adicionales_data = ["ADICIONAL ANIMACION X 1HS. $25.000", "DJ (INCLUYE PANTALLA) $50.000"];
const infantil_condiciones_data = ["Presupuesto valido hasta 01/02/2026"];

// --- 5. 15 Años (NUEVO) ---
const quince_recepcion_data = [
    "Pierna de Cerdo en panes y salsas varias", "Tacos (Carne y Pollo)", "Fondeau de Quesos",
    "Isla de Pastas", "Cazuela Pollo", "Cazuela de Humita",
    "Mini Burguer", "Super Panchos", "Media Mesa Arabe",
    "Albondigas en Salsas", "Chorizo a la Pomorola", "Tabla de Pizzas"
];

const quince_adolescentes_data = [
    { titulo: "Con Barra Caribeña + Palito Helado", precio: 23000 },
    { titulo: "Con Barra Caribeña + Palito Helado + Pizza en Mesa", precio: 27500 },
    { titulo: "Con Barra Caribeña + Palito Helado + Pizza en Mesa + M.Burguer", precio: 33500 },
    { titulo: "Con Barra Caribeña + C.Helada/Palito + Milanesa y papas", precio: 41000 }
];

const quince_mayores_data = [
    {
        titulo: "POLLO",
        precio: 49500,
        descripcion: "ENTRADA:\n* Empanadas de carne y de pollo\n\nPLATO PRINCIPAL:\n* Pollo relleno (Mix de verduras con Jamon, Queso) c/papas rusticas.\n\nPOSTRE:\n* Copa Helada con colchon de Frutas"
    },
    {
        titulo: "CARNE",
        precio: 56000,
        descripcion: "ENTRADA:\n* Sandwiches de Migas (Variedades)\n* Empanadas de carne y pollo\n\nPLATO PRINCIPAL:\n* Bife de Lomo con papas a la crema y Verduras Salteadas\n* Asado (Consultar modificaciones del Presupuesto en Gral.)\n\nPOSTRE:\n* Copa Helada con colchon de Frutas"
    }
];

const quince_adicionales_data = [
    "MADRUGADORES 100P. Pizzas: $160.000. Mini milanesas $300.000",
    "OPCIONAL: BEBIDAS ALCOHOLICAS (CONSULTAR)",
    "OPCIONAL: ISLAS EN EL PATIO $130.000 (INCLUYE MOZO ADICIONAL)",
    "EL CLIENTE TIENE LA OBLIGACION DE RESPONDER X ROTURAS..."
];

const quince_condiciones_data = [
    "Presupuesto valido hasta 01/02/2026, SUJETO A MODIFICACIONES",
    "El Evento se seña con el 30% del total del Evento",
    "Cancelación Total hasta 10 Días anterior al Evento",
    "CONSULTAR PRECIO VIGENTE DE GRUPO ELETROGENO (*)",
    "LAS DECORACIONES SE REALIZAN DE 2 A 3HS ANTES DEL EVENTO",
    "ESTE PRESUPUESTO CUENTA CON VAJILLA BASICA"
];

// ================= LÓGICA DE INTERFAZ =================

// --- Navegación ---
const navItems = document.querySelectorAll('.nav__item');
const sections = document.querySelectorAll('.section');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const tabId = item.getAttribute('data-tab');
        navItems.forEach(i => i.classList.remove('nav__item_active'));
        item.classList.add('nav__item_active');
        sections.forEach(section => {
            section.classList.remove('section_active');
            if (section.id === tabId) {
                setTimeout(() => section.classList.add('section_active'), 50);
            }
        });
    });
});

// --- Funciones Genéricas ---
function renderList(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    items.forEach((item) => createListItem(container, item));
}

function createListItem(container, value = "") {
    const div = document.createElement('div');
    div.className = 'list_item';
    div.innerHTML = `
                <input type="text" class="field__input" style="flex:1" value="${value}">
                <button class="btn btn_danger" onclick="this.parentElement.remove()">×</button>
            `;
    container.appendChild(div);
}

function addItem(containerId) {
    const container = document.getElementById(containerId);
    createListItem(container);
}

// --- Funciones Menús Plato Principal & Mayores Quince (Reuse logic) ---
function renderMenus(containerId, menus) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    menus.forEach(menu => {
        createMenuCard(containerId, menu.titulo, menu.precio, menu.descripcion);
    });
}

function createMenuCard(containerId, titulo = "", precio = 0, descripcion = "") {
    const container = document.getElementById(containerId);
    const menuId = 'menu_' + Date.now() + Math.floor(Math.random() * 100);
    const div = document.createElement('div');
    div.className = 'menu_card';
    div.id = menuId;
    div.innerHTML = `
                <div style="display: flex; justify-content: flex-end; margin-bottom: 0.5rem;">
                    <button class="btn btn_outline_danger" onclick="document.getElementById('${menuId}').remove()">Eliminar Menú</button>
                </div>
                <div class="grid">
                    <div class="field">
                        <label class="field__label">Título (Ej: POLLO)</label>
                        <input type="text" class="field__input menu_titulo" value="${titulo}">
                    </div>
                    <div class="field">
                        <label class="field__label">Precio ($)</label>
                        <input type="number" class="field__input menu_precio" value="${precio}">
                    </div>
                    <div class="field" style="grid-column: 1 / -1;">
                        <label class="field__label">Descripción</label>
                        <textarea class="field__input field__textarea menu_desc">${descripcion}</textarea>
                    </div>
                </div>
            `;
    container.appendChild(div);
}

// Helper para botones 'Agregar'
function addNewMenu() { createMenuCard('menus_container'); }
function addQuinceMayor() { createMenuCard('quince_mayores_container'); }

// --- Funciones Quince Adolescentes (Simple List Title + Price) ---
function renderQuinceAdolescentes() {
    const container = document.getElementById('quince_adolescentes_container');
    if (!container) return;
    container.innerHTML = '';
    quince_adolescentes_data.forEach(item => {
        createAdolescenteItem(container, item.titulo, item.precio);
    });
}

function createAdolescenteItem(container, titulo = "", precio = 0) {
    const div = document.createElement('div');
    div.className = 'price_item_row';
    div.innerHTML = `
                <input type="text" class="field__input" style="flex:1" value="${titulo}" placeholder="Descripción Opción">
                <input type="number" class="field__input" style="width:120px" value="${precio}" placeholder="Precio">
                <button class="btn btn_danger" onclick="this.parentElement.remove()">×</button>
            `;
    container.appendChild(div);
}

function addQuinceAdolescente() {
    const container = document.getElementById('quince_adolescentes_container');
    createAdolescenteItem(container);
}

// --- Guardar ---
function saveData() {
    const btn = document.querySelector('.btn_save');
    const originalText = btn.innerText;
    btn.innerText = "Guardando...";
    btn.style.backgroundColor = "#059669";
    setTimeout(() => {
        btn.innerText = "¡Todos los cambios guardados!";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = "";
        }, 2000);
    }, 800);
}

// --- INICIALIZACIÓN GLOBAL ---
window.onload = () => {
    // 1. Plato Principal
    renderList('list_recepcion', initial_recepcion_items);
    renderMenus('menus_container', initial_menus);

    // 2. Promo Fiesta
    renderList('promo_bocaditos', promo_bocaditos_data);
    renderList('promo_islas', promo_islas_data);
    renderList('promo_lunch_mesa', promo_lunch_mesa_data);
    renderList('promo_condiciones', promo_condiciones_data);

    // 3. Lunch
    renderList('lunch_recepcion', lunch_recepcion_data);
    renderList('lunch_mesa', lunch_mesa_data);
    renderList('lunch_postre', lunch_postre_data);
    renderList('lunch_condiciones', lunch_condiciones_data);

    // 4. Infantil
    renderList('infantil_menu_ninos', infantil_menu_ninos_data);
    renderList('infantil_juegos', infantil_juegos_data);
    renderList('infantil_menu_adultos', infantil_menu_adultos_data);
    renderList('infantil_adicionales', infantil_adicionales_data);
    renderList('infantil_condiciones', infantil_condiciones_data);

    // 5. 15 Años
    renderList('quince_recepcion', quince_recepcion_data);
    renderQuinceAdolescentes();
    renderMenus('quince_mayores_container', quince_mayores_data);
    renderList('quince_adicionales', quince_adicionales_data);
    renderList('quince_condiciones', quince_condiciones_data);
};