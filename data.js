// Simulación de Base de Datos

// Tabla Usuarios (Rutas)
const usersData = [
    { id: 1, name: 'Ruta 01', type: 'ruta' },
    { id: 2, name: 'Ruta 02', type: 'ruta' },
    { id: 3, name: 'Ruta 03', type: 'ruta' }
];

// Tabla Clientes
// assignedUserId: null significa que no está asignado a ninguna ruta
const clientsData = [
    { id: 1, name: 'Tienda La Esquina', address: 'Av. Principal 123', assignedUserId: 1 },
    { id: 2, name: 'Supermercado El Sol', address: 'Calle 5 de Mayo 45', assignedUserId: 1 },
    { id: 3, name: 'Abarrotes Don Pepe', address: 'Blvd. Los Alamos 88', assignedUserId: 2 },
    { id: 4, name: 'Farmacia Central', address: 'Plaza Mayor Local 4', assignedUserId: null },
    { id: 5, name: 'Panadería El Trigo', address: 'Calle Reforma 200', assignedUserId: null },
    { id: 6, name: 'Ferretería El Martillo', address: 'Av. Industrial 500', assignedUserId: null },
    { id: 7, name: 'Papelería Escolar', address: 'Calle Universidad 33', assignedUserId: 2 },
    { id: 8, name: 'Restaurante El Sabor', address: 'Calle del Hambre 99', assignedUserId: null },
    { id: 9, name: 'Cafetería La Taza', address: 'Av. Café 77', assignedUserId: null },
    { id: 10, name: 'Librería Mundo de Letras', address: 'Calle Cultura 12', assignedUserId: null },
    { id: 11, name: 'Bazar El Artesano', address: 'Av. Artesanos 55', assignedUserId: null },
    { id: 12, name: 'Tecnología El Gadget', address: 'Calle Tecnología 66', assignedUserId: null }
];

// Tabla Frecuencias
// type: 'daily' | 'weekly'
// interval: número de días/semanas entre visitas
// days: array de días de la semana (0=Domingo, 1=Lunes, etc.) - solo para tipo 'weekly', null para 'daily'
// assignedUserId: ruta a la que pertenece esta frecuencia
// endDate: fecha final de la frecuencia (null si no tiene fin)
const frequenciesData = [
    { 
        id: 1, 
        name: 'Visita Diaria', 
        startDate: '2026-01-01', 
        endDate: null,
        type: 'daily',
        interval: 42, // Cada 42 días
        days: null, // No aplica para tipo daily
        assignedUserId: 1 // Asignada a Ruta 01
    },
    { 
        id: 2, 
        name: 'Lunes y Viernes', 
        startDate: '2026-01-01', 
        endDate: '2026-12-31',
        type: 'weekly',
        interval: 1, // Cada 1 semana
        days: [1, 5], // Lunes (1) y Viernes (5)
        assignedUserId: 1 // Asignada a Ruta 01
    }
];

// Tabla Relacional Clientes_Frecuencia
const clientFrequenciesData = [
    { clientId: 1, frequencyId: 1 },
    { clientId: 2, frequencyId: 2 }
];