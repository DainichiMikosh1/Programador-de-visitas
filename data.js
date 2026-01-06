// Simulación de Base de Datos

// Tabla Usuarios (Rutas)
const usersData = [
    { id: 1, name: 'Ruta 01', type: 'ruta' },
    { id: 2, name: 'Ruta 02', type: 'ruta' },
    { id: 3, name: 'Ruta 03', type: 'ruta' }
];

// Tabla Clientes
const clientsData = [
    { id: 1, name: 'Tienda La Esquina', address: 'Av. Principal 123' },
    { id: 2, name: 'Supermercado El Sol', address: 'Calle 5 de Mayo 45' },
    { id: 3, name: 'Abarrotes Don Pepe', address: 'Blvd. Los Alamos 88' },
    { id: 4, name: 'Farmacia Central', address: 'Plaza Mayor Local 4' },
    { id: 5, name: 'Panadería El Trigo', address: 'Calle Reforma 200' },
    { id: 6, name: 'Ferretería El Martillo', address: 'Av. Industrial 500' },
    { id: 7, name: 'Papelería Escolar', address: 'Calle Universidad 33' },
    { id: 8, name: 'Restaurante El Sabor', address: 'Calle del Hambre 99' },
    { id: 9, name: 'Cafetería La Taza', address: 'Av. Café 77' },
    { id: 10, name: 'Librería Mundo de Letras', address: 'Calle Cultura 12' },
    { id: 11, name: 'Bazar El Artesano', address: 'Av. Artesanos 55' },
    { id: 12, name: 'Tecnología El Gadget', address: 'Calle Tecnología 66' }
];

// Tabla Frecuencias
// type: 'daily' | 'weekly'
// interval: número de días/semanas entre visitas
// days: array de días de la semana (0=Domingo, 1=Lunes, etc.) - solo para tipo 'weekly', null para 'daily'
// endDate: fecha final de la frecuencia (null si no tiene fin)
const frequenciesData = [
    { 
        id: 1, 
        name: 'Visita Diaria', 
        startDate: '2026-01-01', 
        endDate: null,
        type: 'daily',
        interval: 42, // Cada 42 días
        days: null // No aplica para tipo daily
    },
    { 
        id: 2, 
        name: 'Lunes y Viernes', 
        startDate: '2026-01-01', 
        endDate: '2026-12-31',
        type: 'weekly',
        interval: 1, // Cada 1 semana
        days: [1, 5] // Lunes (1) y Viernes (5)
    }
];

// Tabla Asignador
// Esta tabla centraliza todas las asignaciones de clientes a rutas con sus frecuencias y secuencia de visita
// id: identificador único de la asignación
// clienteId: cliente asignado
// frecuenciaId: frecuencia de visita aplicada
// assignedUserId: ruta a la que pertenece esta asignación
// secuencia: orden de visita dentro de la ruta
const asignador = [
    { 
        id: 1,
        clienteId: 1,
        frecuenciaId: 1,
        assignedUserId: 1,
        secuencia: 1  
    },
    { 
        id: 2,
        clienteId: 2,
        frecuenciaId: 2,
        assignedUserId: 1,
        secuencia: 2  
    }
];