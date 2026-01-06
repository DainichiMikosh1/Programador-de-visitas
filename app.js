// Referencias al DOM
const userSelect = document.getElementById('userSelect');
const assignedClientsTitle = document.getElementById('assignedClientsTitle');
const assignedClientsTableBody = document.querySelector('#assignedClientsTable tbody');
const openModalBtn = document.getElementById('openModalBtn');
const clientModal = document.getElementById('clientModal');
const closeClientModalSpan = document.getElementById('closeClientModal');
const universeClientsTableBody = document.querySelector('#universeClientsTable tbody');
const modalAssignedClientsTableBody = document.querySelector('#modalAssignedClientsTable tbody');

const freqNameInput = document.getElementById('freqName');
const freqStartDateInput = document.getElementById('freqStartDate');
const freqEndDateInput = document.getElementById('freqEndDate');
const freqTypeSelect = document.getElementById('freqType');
const dailyConfigDiv = document.getElementById('dailyConfig');
const weeklyConfigDiv = document.getElementById('weeklyConfig');
const createFreqBtn = document.getElementById('createFreqBtn');
const frequenciesTableBody = document.querySelector('#frequenciesTable tbody');

// Referencias al Modal de Edición de Frecuencia
const editFreqModal = document.getElementById('editFreqModal');
const closeFreqModalSpan = document.getElementById('closeFreqModal');
const editFreqIdInput = document.getElementById('editFreqId');
const editFreqNameInput = document.getElementById('editFreqName');
const editFreqStartDateInput = document.getElementById('editFreqStartDate');
const editFreqEndDateInput = document.getElementById('editFreqEndDate');
const editFreqTypeSelect = document.getElementById('editFreqType');
const editDailyConfigDiv = document.getElementById('editDailyConfig');
const editWeeklyConfigDiv = document.getElementById('editWeeklyConfig');
const saveFreqBtn = document.getElementById('saveFreqBtn');
const routeClientsForFreqTableBody = document.querySelector('#routeClientsForFreqTable tbody');
const freqAssignedClientsTableBody = document.querySelector('#freqAssignedClientsTable tbody');

// Referencias al Calendario
const calendarGrid = document.getElementById('calendarGrid');
const calendarMonthYear = document.getElementById('calendarMonthYear');
const prevMonthBtn = document.getElementById('prevMonthBtn');
const nextMonthBtn = document.getElementById('nextMonthBtn');
const openYearCalendarBtn = document.getElementById('openYearCalendarBtn');

// Referencias al Modal de Calendario Anual
const yearCalendarModal = document.getElementById('yearCalendarModal');
const closeYearCalendarModalSpan = document.getElementById('closeYearCalendarModal');
const yearCalendarGrid = document.getElementById('yearCalendarGrid');
const yearCalendarTitle = document.getElementById('yearCalendarTitle');
const prevYearBtn = document.getElementById('prevYearBtn');
const nextYearBtn = document.getElementById('nextYearBtn');

// Referencias al Tab Vista
const viewRouteSelect = document.getElementById('viewRouteSelect');
const viewFreqSelect = document.getElementById('viewFreqSelect');
const viewClientSelect = document.getElementById('viewClientSelect');
const viewCalendarGrid = document.getElementById('viewCalendarGrid');
const viewCalendarGridHeader = document.querySelector('.view-calendar-section .calendar-grid-header');
const viewCalendarMonthYear = document.getElementById('viewCalendarMonthYear');
const viewPrevMonthBtn = document.getElementById('viewPrevMonthBtn');
const viewNextMonthBtn = document.getElementById('viewNextMonthBtn');
const viewOpenYearCalendarBtn = document.getElementById('viewOpenYearCalendarBtn');
const viewClientsTableBody = document.querySelector('#viewClientsTable tbody');
const selectedDayTitle = document.getElementById('selectedDayTitle');

// Modal Calendario Anual Vista
const viewYearCalendarModal = document.getElementById('viewYearCalendarModal');
const closeViewYearCalendarModalSpan = document.getElementById('closeViewYearCalendarModal');
const viewYearCalendarGrid = document.getElementById('viewYearCalendarGrid');
const viewYearCalendarTitle = document.getElementById('viewYearCalendarTitle');
const viewPrevYearBtn = document.getElementById('viewPrevYearBtn');
const viewNextYearBtn = document.getElementById('viewNextYearBtn');

// Estado actual
let currentSelectedUserId = null;
let currentSelectedFreqId = null; // Frecuencia seleccionada en configuración
let currentEditingFreqId = null;
let currentCalendarDate = new Date();
let currentYearCalendar = new Date().getFullYear();

// Estado Vista
let viewCurrentDate = new Date();
let viewCurrentYear = new Date().getFullYear();
let viewSelectedRoute = 'all';
let viewSelectedFreq = 'all';
let viewSelectedClient = 'all';
let viewSelectedDay = null;
let viewIsYearView = false; // true = vista anual, false = vista mensual

// Inicialización
function init() {
    loadUsers();
    loadFrequencies();
    renderCalendar();
    loadViewFilters();
    renderViewCalendar();
    setupEventListeners();
}

// Cargar Usuarios en el Select
function loadUsers() {
    usersData.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = user.name;
        userSelect.appendChild(option);
    });
}

// Event Listeners
function setupEventListeners() {
    // Cambio de Usuario
    userSelect.addEventListener('change', (e) => {
        currentSelectedUserId = e.target.value ? parseInt(e.target.value) : null;
        currentSelectedFreqId = null; // Resetear selección de frecuencia
        renderAssignedClients();
        loadFrequencies(); // Recargar frecuencias de la ruta actual
        renderCalendar(); // Actualizar calendario
        
        // Habilitar/Deshabilitar botón de agregar clientes
        openModalBtn.disabled = !currentSelectedUserId;
    });

    // Modal Clientes
    openModalBtn.addEventListener('click', openModal);
    closeClientModalSpan.addEventListener('click', closeModal);
    
    // Modal Frecuencias
    closeFreqModalSpan.addEventListener('click', closeFreqModal);

    // Formulario de Frecuencias (Creación)
    freqTypeSelect.addEventListener('change', toggleFrequencyConfig);
    createFreqBtn.addEventListener('click', createFrequency);

    // Formulario de Frecuencias (Edición)
    editFreqTypeSelect.addEventListener('change', toggleEditFrequencyConfig);
    saveFreqBtn.addEventListener('click', saveFrequencyChanges);

    // Calendario
    prevMonthBtn.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
        renderCalendar();
    });
    
    nextMonthBtn.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
        renderCalendar();
    });

    // Calendario Anual
    openYearCalendarBtn.addEventListener('click', openYearCalendar);
    closeYearCalendarModalSpan.addEventListener('click', closeYearCalendar);
    
    prevYearBtn.addEventListener('click', () => {
        currentYearCalendar--;
        renderYearCalendar();
    });
    
    nextYearBtn.addEventListener('click', () => {
        currentYearCalendar++;
        renderYearCalendar();
    });

    window.addEventListener('click', (e) => {
        if (e.target == clientModal) {
            closeModal();
        }
        if (e.target == editFreqModal) {
            closeFreqModal();
        }
        if (e.target == yearCalendarModal) {
            closeYearCalendar();
        }
        if (e.target == viewYearCalendarModal) {
            closeViewYearCalendar();
        }
    });

    // Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    // Vista - Filtros
    viewRouteSelect.addEventListener('change', (e) => {
        viewSelectedRoute = e.target.value;
        loadViewFrequencies();
        renderViewCalendar();
        clearSelectedDay();
    });

    viewFreqSelect.addEventListener('change', (e) => {
        viewSelectedFreq = e.target.value;
        loadViewClients(); // Actualizar lista de clientes disponibles
        renderViewCalendar();
        clearSelectedDay();
    });

    viewClientSelect.addEventListener('change', (e) => {
        viewSelectedClient = e.target.value;
        renderViewCalendar();
        clearSelectedDay();
    });

    // Vista - Calendario
    viewPrevMonthBtn.addEventListener('click', () => {
        if (viewIsYearView) {
            viewCurrentYear--;
        } else {
            viewCurrentDate.setMonth(viewCurrentDate.getMonth() - 1);
        }
        renderViewCalendar();
        clearSelectedDay();
    });

    viewNextMonthBtn.addEventListener('click', () => {
        if (viewIsYearView) {
            viewCurrentYear++;
        } else {
            viewCurrentDate.setMonth(viewCurrentDate.getMonth() + 1);
        }
        renderViewCalendar();
        clearSelectedDay();
    });

    viewOpenYearCalendarBtn.addEventListener('click', toggleViewYearCalendar);
    closeViewYearCalendarModalSpan.addEventListener('click', closeViewYearCalendar);

    viewPrevYearBtn.addEventListener('click', () => {
        viewCurrentYear--;
        renderViewYearCalendar();
    });

    viewNextYearBtn.addEventListener('click', () => {
        viewCurrentYear++;
        renderViewYearCalendar();
    });
}

// Renderizar Tabla de Clientes Asignados (Panel Izquierdo)
function renderAssignedClients() {
    assignedClientsTableBody.innerHTML = '';
    
    if (!currentSelectedUserId) {
        assignedClientsTitle.textContent = 'Clientes Asignados';
        openModalBtn.style.display = 'none';
        return;
    }

    // Obtener asignaciones de la ruta seleccionada
    let assignments = asignador.filter(a => a.assignedUserId === currentSelectedUserId);
    
    // Si hay una frecuencia seleccionada, filtrar solo clientes de esa frecuencia
    if (currentSelectedFreqId) {
        const freq = frequenciesData.find(f => f.id === currentSelectedFreqId);
        assignedClientsTitle.textContent = `Clientes asignados a la frecuencia "${freq.name}"`;
        openModalBtn.style.display = 'none'; // Ocultar botón cuando hay frecuencia seleccionada
        
        assignments = assignments.filter(a => a.frecuenciaId === currentSelectedFreqId);
    } else {
        assignedClientsTitle.textContent = 'Clientes Asignados';
        openModalBtn.style.display = 'block'; // Mostrar botón cuando no hay frecuencia seleccionada
    }

    // Ordenar por secuencia
    assignments.sort((a, b) => a.secuencia - b.secuencia);

    assignments.forEach((assignment, index) => {
        const client = clientsData.find(c => c.id === assignment.clienteId);
        if (!client) return;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${assignment.secuencia}</td>
            <td>${client.name}</td>
            <td>${client.address}</td>
        `;
        assignedClientsTableBody.appendChild(row);
    });
}

// --- Lógica del Modal Clientes ---

function openModal() {
    renderModalTables();
    clientModal.style.display = 'block';
}

function closeModal() {
    clientModal.style.display = 'none';
    renderAssignedClients();
}

function renderModalTables() {
    universeClientsTableBody.innerHTML = '';
    modalAssignedClientsTableBody.innerHTML = '';

    // Clientes asignados a la ruta actual
    const assignedClientIds = asignador
        .filter(a => a.assignedUserId === currentSelectedUserId)
        .map(a => a.clienteId);
    
    const availableClients = clientsData.filter(c => !assignedClientIds.includes(c.id));
    const assignedClients = clientsData.filter(c => assignedClientIds.includes(c.id));

    availableClients.forEach(client => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${client.name}</td>
            <td><button class="btn-action btn-add" onclick="assignClient(${client.id})">Agregar</button></td>
        `;
        universeClientsTableBody.appendChild(row);
    });

    assignedClients.forEach(client => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${client.name}</td>
            <td><button class="btn-action btn-remove" onclick="unassignClient(${client.id})">Quitar</button></td>
        `;
        modalAssignedClientsTableBody.appendChild(row);
    });
}

window.assignClient = function(clientId) {
    // Verificar que no exista ya una asignación de este cliente a esta ruta
    const exists = asignador.some(a => a.clienteId === clientId && a.assignedUserId === currentSelectedUserId);
    if (!exists) {
        // Calcular nueva secuencia (siguiente número)
        const maxSecuencia = asignador
            .filter(a => a.assignedUserId === currentSelectedUserId)
            .reduce((max, a) => Math.max(max, a.secuencia || 0), 0);
        
        // Generar nuevo ID
        const newId = asignador.length > 0 ? Math.max(...asignador.map(a => a.id)) + 1 : 1;
        
        // Crear nueva asignación sin frecuencia (frecuenciaId: null)
        asignador.push({
            id: newId,
            clienteId: clientId,
            frecuenciaId: null,
            assignedUserId: currentSelectedUserId,
            secuencia: maxSecuencia + 1
        });
        renderModalTables();
    }
};

window.unassignClient = function(clientId) {
    // Eliminar todas las asignaciones de este cliente en esta ruta
    const indicesToRemove = [];
    asignador.forEach((a, index) => {
        if (a.clienteId === clientId && a.assignedUserId === currentSelectedUserId) {
            indicesToRemove.push(index);
        }
    });
    
    // Eliminar en orden inverso para no afectar los índices
    indicesToRemove.reverse().forEach(index => {
        asignador.splice(index, 1);
    });
    
    renderModalTables();
};

// --- Lógica de Frecuencias ---

function toggleFrequencyConfig() {
    const type = freqTypeSelect.value;
    if (type === 'daily') {
        dailyConfigDiv.classList.remove('hidden');
        weeklyConfigDiv.classList.add('hidden');
    } else {
        dailyConfigDiv.classList.add('hidden');
        weeklyConfigDiv.classList.remove('hidden');
    }
}

function createFrequency() {
    const name = freqNameInput.value;
    const startDate = freqStartDateInput.value;
    const type = freqTypeSelect.value;

    if (!name || !startDate) {
        alert('Por favor complete el nombre y la fecha de inicio.');
        return;
    }
    
    if (!currentSelectedUserId) {
        alert('Por favor seleccione una ruta antes de crear una frecuencia.');
        return;
    }

    let interval = 1;
    let days = null;

    if (type === 'daily') {
        interval = parseInt(document.getElementById('dailyInterval').value);
        days = null; // No aplica para frecuencias diarias
    } else {
        interval = parseInt(document.getElementById('weeklyInterval').value);
        const checkboxes = document.querySelectorAll('input[name="day"]:checked');
        days = Array.from(checkboxes).map(cb => parseInt(cb.value));
        
        if (days.length === 0) {
            alert('Seleccione al menos un día de la semana.');
            return;
        }
    }

    const newFreq = {
        id: frequenciesData.length > 0 ? Math.max(...frequenciesData.map(f => f.id)) + 1 : 1,
        name: name,
        startDate: startDate,
        endDate: freqEndDateInput.value || null,
        type: type,
        interval: interval,
        days: days
    };

    frequenciesData.push(newFreq);
    loadFrequencies();
    renderCalendar(); // Actualizar calendario
    
    // Limpiar formulario
    freqNameInput.value = '';
    freqStartDateInput.value = '';
    freqEndDateInput.value = '';
    
    alert('Frecuencia creada exitosamente. Ahora asigne clientes a esta frecuencia.');
    
    // Abrir automáticamente el modal para asignar clientes
    openEditFreqModal(newFreq.id);
}

function loadFrequencies() {
    frequenciesTableBody.innerHTML = '';
    
    // Obtener frecuencias usadas en la ruta seleccionada desde asignador
    let filteredFrequencies = [];
    if (currentSelectedUserId) {
        const freqIds = [...new Set(asignador
            .filter(a => a.assignedUserId === currentSelectedUserId && a.frecuenciaId !== null)
            .map(a => a.frecuenciaId))];
        
        filteredFrequencies = frequenciesData.filter(f => freqIds.includes(f.id));
    }
    
    filteredFrequencies.forEach(freq => {
        let detailText = '';
        if (freq.type === 'daily') {
            detailText = `Cada ${freq.interval} día(s)`;
        } else {
            const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
            const daysStr = freq.days.map(d => dayNames[d]).join(', ');
            detailText = `Cada ${freq.interval} semana(s) los [${daysStr}]`;
        }
        
        const endDateText = freq.endDate ? ` | Hasta: ${freq.endDate}` : ' | Sin fin';

        const row = document.createElement('tr');
        row.className = currentSelectedFreqId === freq.id ? 'selected-freq' : '';
        row.innerHTML = `
            <td>${freq.name}</td>
            <td>${freq.type === 'daily' ? 'Diaria' : 'Semanal'}</td>
            <td>${detailText}${endDateText}</td>
            <td><button class="btn-action btn-primary" onclick="openEditFreqModal(${freq.id})">Editar</button></td>
        `;
        
        // Hacer la fila clickeable (excepto el botón)
        row.addEventListener('click', (e) => {
            if (e.target.tagName !== 'BUTTON') {
                selectFrequency(freq.id);
            }
        });
        row.style.cursor = 'pointer';
        
        frequenciesTableBody.appendChild(row);
    });
}

// Seleccionar frecuencia para filtrar
function selectFrequency(freqId) {
    // Si se clickea la misma frecuencia, deseleccionar
    if (currentSelectedFreqId === freqId) {
        currentSelectedFreqId = null;
    } else {
        currentSelectedFreqId = freqId;
    }
    
    // Actualizar la vista
    loadFrequencies();
    renderAssignedClients();
    renderCalendar();
}

// --- Lógica de Edición de Frecuencias ---

window.openEditFreqModal = function(freqId) {
    const freq = frequenciesData.find(f => f.id === freqId);
    if (!freq) return;

    currentEditingFreqId = freqId;
    editFreqIdInput.value = freq.id;
    editFreqNameInput.value = freq.name;
    editFreqStartDateInput.value = freq.startDate;
    editFreqEndDateInput.value = freq.endDate || '';
    editFreqTypeSelect.value = freq.type;

    toggleEditFrequencyConfig();

    if (freq.type === 'daily') {
        document.getElementById('editDailyInterval').value = freq.interval;
    } else {
        document.getElementById('editWeeklyInterval').value = freq.interval;
        const checkboxes = document.querySelectorAll('input[name="editDay"]');
        checkboxes.forEach(cb => {
            cb.checked = freq.days.includes(parseInt(cb.value));
        });
    }

    renderFreqModalTables();
    editFreqModal.style.display = 'block';
};

function closeFreqModal() {
    editFreqModal.style.display = 'none';
    currentEditingFreqId = null;
}

function toggleEditFrequencyConfig() {
    const type = editFreqTypeSelect.value;
    if (type === 'daily') {
        editDailyConfigDiv.classList.remove('hidden');
        editWeeklyConfigDiv.classList.add('hidden');
    } else {
        editDailyConfigDiv.classList.add('hidden');
        editWeeklyConfigDiv.classList.remove('hidden');
    }
}

function saveFrequencyChanges() {
    const freqId = parseInt(editFreqIdInput.value);
    const freq = frequenciesData.find(f => f.id === freqId);
    if (!freq) return;

    freq.name = editFreqNameInput.value;
    freq.startDate = editFreqStartDateInput.value;
    freq.endDate = editFreqEndDateInput.value || null;
    freq.type = editFreqTypeSelect.value;

    if (freq.type === 'daily') {
        freq.interval = parseInt(document.getElementById('editDailyInterval').value);
        freq.days = null;
    } else {
        freq.interval = parseInt(document.getElementById('editWeeklyInterval').value);
        const checkboxes = document.querySelectorAll('input[name="editDay"]:checked');
        freq.days = Array.from(checkboxes).map(cb => parseInt(cb.value));
        
        if (freq.days.length === 0) {
            alert('Seleccione al menos un día de la semana.');
            return;
        }
    }

    loadFrequencies();
    renderCalendar(); // Actualizar calendario
    closeFreqModal();
    alert('Frecuencia actualizada.');
}

function renderFreqModalTables() {
    routeClientsForFreqTableBody.innerHTML = '';
    freqAssignedClientsTableBody.innerHTML = '';

    if (!currentEditingFreqId) return;

    // Clientes asignados a la frecuencia actual en la ruta actual
    const freqClientIds = asignador
        .filter(a => a.assignedUserId === currentSelectedUserId && a.frecuenciaId === currentEditingFreqId)
        .map(a => a.clienteId);

    // Clientes en la frecuencia (Objetos completos)
    const clientsInFreq = clientsData.filter(c => freqClientIds.includes(c.id));

    // Clientes disponibles: deben estar en la ruta pero sin esta frecuencia
    let availableClients = [];
    if (currentSelectedUserId) {
        const routeClientIds = asignador
            .filter(a => a.assignedUserId === currentSelectedUserId)
            .map(a => a.clienteId);
        
        availableClients = clientsData.filter(c => 
            routeClientIds.includes(c.id) && !freqClientIds.includes(c.id)
        );
    } else {
        // Opcional: Mostrar mensaje de que debe seleccionar una ruta primero
    }

    // Renderizar Disponibles (En Ruta, no en Frecuencia)
    if (!currentSelectedUserId) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="2"><em>Seleccione una ruta en el panel izquierdo para ver clientes disponibles.</em></td>`;
        routeClientsForFreqTableBody.appendChild(row);
    } else {
        availableClients.forEach(client => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${client.name}</td>
                <td><button class="btn-action btn-add" onclick="addClientToFreq(${client.id})">Asignar</button></td>
            `;
            routeClientsForFreqTableBody.appendChild(row);
        });
    }

    // Renderizar Asignados a Frecuencia
    clientsInFreq.forEach(client => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${client.name}</td>
            <td><button class="btn-action btn-remove" onclick="removeClientFromFreq(${client.id})">Quitar</button></td>
        `;
        freqAssignedClientsTableBody.appendChild(row);
    });
}

window.addClientToFreq = function(clientId) {
    if (!currentEditingFreqId || !currentSelectedUserId) return;
    
    // Buscar la asignación del cliente en esta ruta y actualizar su frecuencia
    const assignment = asignador.find(a => 
        a.clienteId === clientId && 
        a.assignedUserId === currentSelectedUserId
    );
    
    if (assignment) {
        assignment.frecuenciaId = currentEditingFreqId;
        renderFreqModalTables();
        loadFrequencies(); // Actualizar lista de frecuencias
    }
};

window.removeClientFromFreq = function(clientId) {
    if (!currentEditingFreqId || !currentSelectedUserId) return;

    // Buscar la asignación y quitar la frecuencia (poner null)
    const assignment = asignador.find(a => 
        a.clienteId === clientId && 
        a.assignedUserId === currentSelectedUserId && 
        a.frecuenciaId === currentEditingFreqId
    );
    
    if (assignment) {
        assignment.frecuenciaId = null;
        renderFreqModalTables();
    }
};

// --- Lógica del Calendario ---

function renderCalendar() {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    // Actualizar título
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    calendarMonthYear.textContent = `${monthNames[month]} ${year}`;
    
    // Limpiar grid
    calendarGrid.innerHTML = '';
    
    // Calcular visitas para cada día del mes
    const visitsPerDay = calculateVisitsForMonth(year, month);
    
    // Primer día del mes y último día
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const prevLastDate = new Date(year, month, 0).getDate();
    
    // Días del mes anterior
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = prevLastDate - i;
        const dayDiv = createCalendarDay(day, 0, true);
        calendarGrid.appendChild(dayDiv);
    }
    
    // Días del mes actual
    for (let day = 1; day <= lastDate; day++) {
        const visitCount = visitsPerDay[day] || 0;
        const dayDiv = createCalendarDay(day, visitCount, false);
        calendarGrid.appendChild(dayDiv);
    }
    
    // Días del mes siguiente (completar la última semana)
    const totalCells = calendarGrid.children.length;
    const remainingCells = 42 - totalCells; // 6 semanas x 7 días
    for (let day = 1; day <= remainingCells; day++) {
        const dayDiv = createCalendarDay(day, 0, true);
        calendarGrid.appendChild(dayDiv);
    }
}

function createCalendarDay(dayNumber, visitCount, isOtherMonth) {
    const dayDiv = document.createElement('div');
    dayDiv.className = 'calendar-day';
    if (isOtherMonth) dayDiv.classList.add('other-month');
    if (visitCount > 0) dayDiv.classList.add('has-visits');
    
    const dayNumberSpan = document.createElement('span');
    dayNumberSpan.className = 'calendar-day-number';
    dayNumberSpan.textContent = dayNumber;
    dayDiv.appendChild(dayNumberSpan);
    
    if (visitCount > 0) {
        const badge = document.createElement('div');
        badge.className = 'visit-badge';
        badge.textContent = visitCount;
        dayDiv.appendChild(badge);
    }
    
    return dayDiv;
}

function calculateVisitsForMonth(year, month) {
    const visitsPerDay = {};
    
    // Obtener asignaciones de la ruta seleccionada
    let assignments = currentSelectedUserId 
        ? asignador.filter(a => a.assignedUserId === currentSelectedUserId && a.frecuenciaId !== null)
        : [];
    
    // Si hay una frecuencia seleccionada, filtrar solo esa frecuencia
    if (currentSelectedFreqId) {
        assignments = assignments.filter(a => a.frecuenciaId === currentSelectedFreqId);
    }
    
    // Agrupar asignaciones por frecuencia
    const assignmentsByFreq = {};
    assignments.forEach(a => {
        if (!assignmentsByFreq[a.frecuenciaId]) {
            assignmentsByFreq[a.frecuenciaId] = [];
        }
        assignmentsByFreq[a.frecuenciaId].push(a);
    });
    
    // Iterar sobre cada grupo de frecuencias
    Object.keys(assignmentsByFreq).forEach(freqId => {
        const freq = frequenciesData.find(f => f.id === parseInt(freqId));
        if (!freq) return;
        
        const clientCount = assignmentsByFreq[freqId].length;
        
        if (clientCount === 0) return; // No hay clientes, saltamos esta frecuencia
        
        // Generar fechas de visita según el tipo de frecuencia
        const visitDates = generateVisitDates(freq, year, month);
        
        // Agregar el conteo de clientes a cada día
        visitDates.forEach(date => {
            const day = date.getDate();
            visitsPerDay[day] = (visitsPerDay[day] || 0) + clientCount;
        });
    });
    
    return visitsPerDay;
}

function generateVisitDates(frequency, year, month) {
    const dates = [];
    const startDate = new Date(frequency.startDate);
    const endDate = frequency.endDate ? new Date(frequency.endDate) : null;
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    
    // Si hay fecha final y es antes del primer día del mes, no hay visitas
    if (endDate && endDate < firstDayOfMonth) {
        return dates;
    }
    
    if (frequency.type === 'daily') {
        const interval = frequency.interval;
        
        // Comenzar desde la fecha de inicio o el primer día del mes, lo que sea más tarde
        let currentDate = new Date(Math.max(startDate, firstDayOfMonth));
        
        // Calcular cuántos días desde startDate hasta currentDate
        const daysSinceStart = Math.floor((currentDate - startDate) / (1000 * 60 * 60 * 24));
        
        // Ajustar al próximo día válido según el intervalo
        const offset = daysSinceStart % interval;
        if (offset > 0) {
            currentDate.setDate(currentDate.getDate() + (interval - offset));
        }
        
        // Límite superior: el último día del mes o la fecha final, lo que sea antes
        const upperLimit = endDate ? new Date(Math.min(lastDayOfMonth, endDate)) : lastDayOfMonth;
        
        // Generar fechas dentro del mes
        while (currentDate <= upperLimit) {
            if (currentDate >= firstDayOfMonth && currentDate.getMonth() === month) {
                dates.push(new Date(currentDate));
            }
            currentDate.setDate(currentDate.getDate() + interval);
        }
    } else if (frequency.type === 'weekly') {
        const weekInterval = frequency.interval;
        const validDays = frequency.days; // Array de días de la semana (0-6)
        
        // Comenzar desde la fecha de inicio o antes si es necesario
        let currentDate = new Date(startDate);
        
        // Retroceder al inicio de la semana de la fecha de inicio
        currentDate.setDate(currentDate.getDate() - currentDate.getDay());
        
        let weekCount = 0;
        
        // Límite superior: el último día del mes o la fecha final, lo que sea antes
        const upperLimit = endDate ? new Date(Math.min(lastDayOfMonth, endDate)) : lastDayOfMonth;
        
        // Iterar semana por semana
        while (currentDate <= upperLimit) {
            // Verificar si esta semana debería tener visitas
            const weeksSinceStart = Math.floor((currentDate - startDate) / (1000 * 60 * 60 * 24 * 7));
            const isVisitWeek = weeksSinceStart % weekInterval === 0;
            
            if (isVisitWeek) {
                // Agregar días válidos de esta semana
                validDays.forEach(dayOfWeek => {
                    const visitDate = new Date(currentDate);
                    visitDate.setDate(visitDate.getDate() + dayOfWeek);
                    
                    if (visitDate >= startDate && 
                        visitDate >= firstDayOfMonth && 
                        visitDate <= upperLimit &&
                        visitDate.getMonth() === month) {
                        dates.push(new Date(visitDate));
                    }
                });
            }
            
            // Avanzar una semana
            currentDate.setDate(currentDate.getDate() + 7);
            weekCount++;
        }
    }
    
    return dates;
}

// Función para crear día en calendario anual del modal (Configurar)
function createYearCalendarDay(dayNumber, visitCount, isOtherMonth) {
    const dayDiv = document.createElement('div');
    dayDiv.className = 'year-calendar-day';
    
    if (isOtherMonth) {
        dayDiv.classList.add('other-month');
    }
    
    if (visitCount > 0) {
        dayDiv.classList.add('has-visits');
    }
    
    const dayNumberSpan = document.createElement('span');
    dayNumberSpan.textContent = dayNumber;
    dayDiv.appendChild(dayNumberSpan);
    
    if (visitCount > 0) {
        const badge = document.createElement('div');
        badge.className = 'year-visit-badge';
        badge.textContent = visitCount;
        dayDiv.appendChild(badge);
    }
    
    return dayDiv;
}

// --- Lógica del Calendario Anual ---

function openYearCalendar() {
    if (!currentSelectedUserId) {
        alert('Por favor seleccione una ruta para ver el calendario anual.');
        return;
    }
    currentYearCalendar = currentCalendarDate.getFullYear();
    renderYearCalendar();
    yearCalendarModal.style.display = 'block';
}

function closeYearCalendar() {
    yearCalendarModal.style.display = 'none';
}

function renderYearCalendar() {
    yearCalendarTitle.textContent = `Calendario de Visitas - Año ${currentYearCalendar}`;
    yearCalendarGrid.innerHTML = '';
    
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    
    // Generar 12 meses
    for (let month = 0; month < 12; month++) {
        const monthContainer = document.createElement('div');
        monthContainer.className = 'year-month-container';
        
        const monthTitle = document.createElement('h4');
        monthTitle.textContent = monthNames[month];
        monthContainer.appendChild(monthTitle);
        
        // Header de días
        const gridHeader = document.createElement('div');
        gridHeader.className = 'year-calendar-grid-header';
        gridHeader.innerHTML = '<div>D</div><div>L</div><div>M</div><div>X</div><div>J</div><div>V</div><div>S</div>';
        monthContainer.appendChild(gridHeader);
        
        // Grid de días
        const monthGrid = document.createElement('div');
        monthGrid.className = 'year-month-grid';
        
        // Calcular visitas para este mes
        const visitsPerDay = calculateVisitsForMonth(currentYearCalendar, month);
        
        // Primer día del mes y último día
        const firstDay = new Date(currentYearCalendar, month, 1).getDay();
        const lastDate = new Date(currentYearCalendar, month + 1, 0).getDate();
        const prevLastDate = new Date(currentYearCalendar, month, 0).getDate();
        
        // Días del mes anterior
        for (let i = firstDay - 1; i >= 0; i--) {
            const day = prevLastDate - i;
            const dayDiv = createYearCalendarDay(day, 0, true);
            monthGrid.appendChild(dayDiv);
        }
        
        // Días del mes actual
        for (let day = 1; day <= lastDate; day++) {
            const visitCount = visitsPerDay[day] || 0;
            const dayDiv = createYearCalendarDay(day, visitCount, false);
            monthGrid.appendChild(dayDiv);
        }
        
        // Días del mes siguiente (completar la última semana)
        const totalCells = monthGrid.children.length;
        const remainingCells = 42 - totalCells; // 6 semanas x 7 días
        for (let day = 1; day <= remainingCells; day++) {
            const dayDiv = createYearCalendarDay(day, 0, true);
            monthGrid.appendChild(dayDiv);
        }
        
        monthContainer.appendChild(monthGrid);
        yearCalendarGrid.appendChild(monthContainer);
    }
}

// --- Lógica de Tabs ---

function switchTab(tabName) {
    // Ocultar todos los tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar tab seleccionado
    if (tabName === 'config') {
        document.getElementById('configTab').classList.add('active');
        document.querySelector('[data-tab="config"]').classList.add('active');
    } else if (tabName === 'view') {
        document.getElementById('viewTab').classList.add('active');
        document.querySelector('[data-tab="view"]').classList.add('active');
    }
}

// --- Lógica de Vista ---

function loadViewFilters() {
    // Cargar rutas en el selector
    viewRouteSelect.innerHTML = '<option value="all">Todas las Rutas</option>';
    usersData.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = user.name;
        viewRouteSelect.appendChild(option);
    });

    loadViewFrequencies();
    loadViewClients();
}

function loadViewFrequencies() {
    // Cargar frecuencias filtradas por ruta
    viewFreqSelect.innerHTML = '<option value="all">Todas las Frecuencias</option>';
    
    let freqIds = [];
    if (viewSelectedRoute !== 'all') {
        // Obtener frecuencias usadas en esta ruta
        freqIds = [...new Set(asignador
            .filter(a => a.assignedUserId === parseInt(viewSelectedRoute) && a.frecuenciaId !== null)
            .map(a => a.frecuenciaId))];
    } else {
        // Todas las frecuencias usadas en cualquier ruta
        freqIds = [...new Set(asignador
            .filter(a => a.frecuenciaId !== null)
            .map(a => a.frecuenciaId))];
    }
    
    const filteredFreqs = frequenciesData.filter(f => freqIds.includes(f.id));
    
    filteredFreqs.forEach(freq => {
        const option = document.createElement('option');
        option.value = freq.id;
        option.textContent = freq.name;
        viewFreqSelect.appendChild(option);
    });
    
    loadViewClients();
}

function loadViewClients() {
    // Cargar clientes filtrados por ruta y frecuencia
    viewClientSelect.innerHTML = '<option value="all">Todos los Clientes</option>';
    
    let assignments = asignador.filter(a => a.frecuenciaId !== null);
    
    // Filtrar por ruta si es necesario
    if (viewSelectedRoute !== 'all') {
        assignments = assignments.filter(a => a.assignedUserId === parseInt(viewSelectedRoute));
    }
    
    // Filtrar por frecuencia si es necesario
    if (viewSelectedFreq !== 'all') {
        assignments = assignments.filter(a => a.frecuenciaId === parseInt(viewSelectedFreq));
    }
    
    // Obtener IDs únicos de clientes
    const clientIds = [...new Set(assignments.map(a => a.clienteId))];
    
    // Obtener objetos de clientes
    const filteredClients = clientsData.filter(c => clientIds.includes(c.id));
    
    // Ordenar por nombre
    filteredClients.sort((a, b) => a.name.localeCompare(b.name));
    
    filteredClients.forEach(client => {
        const option = document.createElement('option');
        option.value = client.id;
        option.textContent = client.name;
        viewClientSelect.appendChild(option);
    });
}

function renderViewCalendar() {
    if (viewIsYearView) {
        renderViewYearCalendar();
    } else {
        renderViewMonthCalendar();
    }
}

function renderViewMonthCalendar() {
    const year = viewCurrentDate.getFullYear();
    const month = viewCurrentDate.getMonth();
    
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    viewCalendarMonthYear.textContent = `${monthNames[month]} ${year}`;
    
    // Actualizar texto del botón
    viewOpenYearCalendarBtn.textContent = 'Ver Año Completo';
    
    // Mostrar encabezado de días de la semana en vista mensual
    if (viewCalendarGridHeader) {
        viewCalendarGridHeader.style.display = 'grid';
    }
    
    viewCalendarGrid.innerHTML = '';
    viewCalendarGrid.className = 'calendar-grid'; // Clase normal
    
    const visitsPerDay = calculateViewVisitsForMonth(year, month);
    
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const prevLastDate = new Date(year, month, 0).getDate();
    
    // Días del mes anterior
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = prevLastDate - i;
        const dayDiv = createViewCalendarDay(day, 0, true, year, month - 1);
        viewCalendarGrid.appendChild(dayDiv);
    }
    
    // Días del mes actual
    for (let day = 1; day <= lastDate; day++) {
        const visitCount = visitsPerDay[day] ? visitsPerDay[day].count : 0;
        const dayDiv = createViewCalendarDay(day, visitCount, false, year, month);
        viewCalendarGrid.appendChild(dayDiv);
    }
    
    // Días del mes siguiente
    const totalCells = viewCalendarGrid.children.length;
    const remainingCells = 42 - totalCells;
    for (let day = 1; day <= remainingCells; day++) {
        const dayDiv = createViewCalendarDay(day, 0, true, year, month + 1);
        viewCalendarGrid.appendChild(dayDiv);
    }
}

function createViewCalendarDay(dayNumber, visitCount, isOtherMonth, year, month) {
    const dayDiv = document.createElement('div');
    
    if (viewIsYearView) {
        dayDiv.className = 'year-calendar-day';
        if (isOtherMonth) dayDiv.classList.add('other-month');
        if (visitCount > 0) dayDiv.classList.add('has-visits');
    } else {
        dayDiv.className = 'calendar-day';
        if (isOtherMonth) dayDiv.classList.add('other-month');
        if (visitCount > 0) {
            dayDiv.classList.add('has-visits');
            dayDiv.classList.add('clickable');
        }
    }
    
    // Verificar si es el día seleccionado
    if (viewSelectedDay && 
        viewSelectedDay.day === dayNumber && 
        viewSelectedDay.month === month && 
        viewSelectedDay.year === year &&
        !isOtherMonth) {
        dayDiv.classList.add('selected');
    }
    
    const dayNumberSpan = document.createElement('span');
    dayNumberSpan.className = viewIsYearView ? 'year-calendar-day-number' : 'calendar-day-number';
    dayNumberSpan.textContent = dayNumber;
    dayDiv.appendChild(dayNumberSpan);
    
    if (visitCount > 0) {
        const badge = document.createElement('div');
        badge.className = viewIsYearView ? 'year-visit-badge' : 'visit-badge';
        badge.textContent = visitCount;
        dayDiv.appendChild(badge);
        
        // Agregar evento click
        dayDiv.addEventListener('click', () => {
            selectViewDay(dayNumber, month, year);
        });
    }
    
    return dayDiv;
}

function calculateViewVisitsForMonth(year, month) {
    const visitsPerDay = {};
    
    // Obtener asignaciones según filtros
    let assignments = asignador.filter(a => a.frecuenciaId !== null);
    
    if (viewSelectedRoute !== 'all') {
        assignments = assignments.filter(a => a.assignedUserId === parseInt(viewSelectedRoute));
    }
    
    if (viewSelectedFreq !== 'all') {
        assignments = assignments.filter(a => a.frecuenciaId === parseInt(viewSelectedFreq));
    }
    
    if (viewSelectedClient !== 'all') {
        assignments = assignments.filter(a => a.clienteId === parseInt(viewSelectedClient));
    }
    
    assignments.forEach(assignment => {
        const freq = frequenciesData.find(f => f.id === assignment.frecuenciaId);
        if (!freq) return;
        
        const visitDates = generateVisitDates(freq, year, month);
        
        visitDates.forEach(date => {
            const day = date.getDate();
            if (!visitsPerDay[day]) {
                visitsPerDay[day] = { count: 0, clients: [] };
            }
            visitsPerDay[day].count++;
            visitsPerDay[day].clients.push({
                clientId: assignment.clienteId,
                freqId: freq.id,
                routeId: assignment.assignedUserId,
                secuencia: assignment.secuencia
            });
        });
    });
    
    return visitsPerDay;
}

function selectViewDay(day, month, year) {
    viewSelectedDay = { day, month, year };
    renderViewCalendar(); // Re-renderizar para mostrar selección
    showClientsForDay(day, month, year);
}

function showClientsForDay(day, month, year) {
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    selectedDayTitle.textContent = `Clientes a visitar el ${day} de ${monthNames[month]} de ${year}`;
    
    viewClientsTableBody.innerHTML = '';
    
    const visitsPerDay = calculateViewVisitsForMonth(year, month);
    const dayVisits = visitsPerDay[day];
    
    if (!dayVisits || dayVisits.clients.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="5"><em>No hay visitas programadas para este día</em></td>';
        viewClientsTableBody.appendChild(row);
        return;
    }
    
    dayVisits.clients.forEach((visit, index) => {
        const client = clientsData.find(c => c.id === visit.clientId);
        const freq = frequenciesData.find(f => f.id === visit.freqId);
        const route = usersData.find(u => u.id === visit.routeId);
        
        if (client && freq && route) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${client.name}</td>
                <td>${client.address}</td>
                <td>${route.name}</td>
                <td>${freq.name}</td>
            `;
            viewClientsTableBody.appendChild(row);
        }
    });
}

function clearSelectedDay() {
    viewSelectedDay = null;
    selectedDayTitle.textContent = 'Seleccione un día para ver los clientes';
    viewClientsTableBody.innerHTML = '';
}

// Calendario Anual Vista
function toggleViewYearCalendar() {
    viewIsYearView = !viewIsYearView;
    clearSelectedDay();
    
    if (viewIsYearView) {
        viewCurrentYear = viewCurrentDate.getFullYear();
    }
    
    renderViewCalendar();
}

function openViewYearCalendar() {
    viewCurrentYear = viewCurrentDate.getFullYear();
    renderViewYearCalendar();
    viewYearCalendarModal.style.display = 'block';
}

function closeViewYearCalendar() {
    viewYearCalendarModal.style.display = 'none';
}

function renderViewYearCalendar() {
    viewCalendarMonthYear.textContent = `Año ${viewCurrentYear}`;
    
    // Actualizar texto del botón
    viewOpenYearCalendarBtn.textContent = 'Ver Mes';
    
    // Ocultar encabezado de días de la semana en vista anual
    if (viewCalendarGridHeader) {
        viewCalendarGridHeader.style.display = 'none';
    }
    
    viewCalendarGrid.innerHTML = '';
    viewCalendarGrid.className = 'year-calendar-grid'; // Cambiar a grid de año
    
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    
    for (let month = 0; month < 12; month++) {
        const monthContainer = document.createElement('div');
        monthContainer.className = 'year-month-container';
        
        const monthTitle = document.createElement('h4');
        monthTitle.textContent = monthNames[month];
        monthContainer.appendChild(monthTitle);
        
        const gridHeader = document.createElement('div');
        gridHeader.className = 'year-calendar-grid-header';
        gridHeader.innerHTML = '<div>D</div><div>L</div><div>M</div><div>X</div><div>J</div><div>V</div><div>S</div>';
        monthContainer.appendChild(gridHeader);
        
        const monthGrid = document.createElement('div');
        monthGrid.className = 'year-month-grid';
        
        const visitsPerDay = calculateViewVisitsForMonth(viewCurrentYear, month);
        
        const firstDay = new Date(viewCurrentYear, month, 1).getDay();
        const lastDate = new Date(viewCurrentYear, month + 1, 0).getDate();
        const prevLastDate = new Date(viewCurrentYear, month, 0).getDate();
        
        for (let i = firstDay - 1; i >= 0; i--) {
            const day = prevLastDate - i;
            const dayDiv = createViewCalendarDay(day, 0, true, viewCurrentYear, month - 1);
            monthGrid.appendChild(dayDiv);
        }
        
        for (let day = 1; day <= lastDate; day++) {
            const visitCount = visitsPerDay[day] ? visitsPerDay[day].count : 0;
            const dayDiv = createViewCalendarDay(day, visitCount, false, viewCurrentYear, month);
            monthGrid.appendChild(dayDiv);
        }
        
        const totalCells = monthGrid.children.length;
        const remainingCells = 42 - totalCells;
        for (let day = 1; day <= remainingCells; day++) {
            const dayDiv = createViewCalendarDay(day, 0, true, viewCurrentYear, month + 1);
            monthGrid.appendChild(dayDiv);
        }
        
        monthContainer.appendChild(monthGrid);
        viewCalendarGrid.appendChild(monthContainer);
    }
}

// Iniciar aplicación
init();
