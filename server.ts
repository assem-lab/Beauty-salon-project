
import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';

const app = express();
const db = new Database('beauty_salon.db');

app.use(cors());
app.use(express.json());

// Create database tables
db.exec(`
  CREATE TABLE IF NOT EXISTS specialists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    specialization TEXT NOT NULL
  );
    CREATE TABLE IF NOT EXISTS services (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        duration INTEGER NOT NULL,
        price REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS specialist_services (
    specialist_id INTEGER NOT NULL,
    service_id INTEGER NOT NULL,
    PRIMARY KEY (specialist_id, service_id),
    FOREIGN KEY (specialist_id) REFERENCES specialists(id),
    FOREIGN KEY (service_id) REFERENCES services(id)
    );
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    service TEXT NOT NULL,
    specialist_id INTEGER,
    appointment_date TEXT NOT NULL,
    appointment_time TEXT NOT NULL,
    notes TEXT,
    FOREIGN KEY (specialist_id) REFERENCES specialists(id)
  );
`);

// Add test specialists if table is empty
const count = db.prepare('SELECT COUNT(*) as total FROM specialists').get() as { total: number };

const specialists = [
    ['Аружан Сәрсенова', 'Hair Stylist'],
    ['Мадина Омарова', 'Hair Stylist'],
    ['Жанель Төлегенова', 'Hair Stylist'],
    ['Дана Мұратова', 'Makeup Artist'],
    ['Әлия Қасымова', 'Makeup Artist'],
    ['Назерке Ермекова', 'Makeup Artist'],
    ['Айгерім Нұрланова', 'Nail Technician'],
    ['Алина Бекова', 'Nail Technician'],
    ['Динара Әбілова', 'Nail Technician'],
];

const insertSpecialist = db.prepare(
    'INSERT INTO specialists (name, specialization) VALUES (?, ?)'
);

const existingSpecialists = db.prepare(
    'SELECT COUNT(*) as total FROM specialists'
).get() as { total: number };

if (existingSpecialists.total === 0) {
    for (const [name, specialization] of specialists) {
        insertSpecialist.run(name, specialization);
    }
} else {
    const updateNames = [
        ['Аружан Сәрсенова', 'Hair Stylist'],
        ['Дана Мұратова', 'Makeup Artist'],
        ['Айгерім Нұрланова', 'Nail Technician'],
    ];

    const updateSpecialist = db.prepare(
        'UPDATE specialists SET name = ?, specialization = ? WHERE name = ?'
    );

    updateSpecialist.run('Аружан Сәрсенова', 'Hair Stylist', 'Anna Smith');
    updateSpecialist.run('Дана Мұратова', 'Makeup Artist', 'Maria Brown');
    updateSpecialist.run('Айгерім Нұрланова', 'Nail Technician', 'Sofia Davis');

    const add = db.prepare(
        'INSERT INTO specialists (name, specialization) SELECT ?, ? WHERE NOT EXISTS (SELECT 1 FROM specialists WHERE name = ?)'
    );

    add.run('Мадина Омарова', 'Hair Stylist', 'Мадина Омарова');
    add.run('Жанель Төлегенова', 'Hair Stylist', 'Жанель Төлегенова');
    add.run('Әлия Қасымова', 'Makeup Artist', 'Әлия Қасымова');
    add.run('Назерке Ермекова', 'Makeup Artist', 'Назерке Ермекова');
    add.run('Алина Бекова', 'Nail Technician', 'Алина Бекова');
    add.run('Динара Әбілова', 'Nail Technician', 'Динара Әбілова');
}

// Add test services if table is empty
const serviceCount = db.prepare(
    'SELECT COUNT(*) as total FROM services'
).get() as { total: number };

if (serviceCount.total === 0) {
    const insertService = db.prepare(
        'INSERT INTO services (name, category, duration, price) VALUES (?, ?, ?, ?)'
    );

    insertService.run('Classic Manicure', 'Nail Technician', 60, 8000);
    insertService.run('Gel Manicure', 'Nail Technician', 90, 12000);
    insertService.run('Hair Styling', 'Hair Stylist', 60, 10000);
    insertService.run('Haircut', 'Hair Stylist', 60, 8000);
    insertService.run('Professional Makeup', 'Makeup Artist', 90, 15000);
    insertService.run('Evening Makeup', 'Makeup Artist', 120, 20000);
}

// Connect specialists with their services
const specialistServiceCount = db.prepare(
    'SELECT COUNT(*) as total FROM specialist_services'
).get() as { total: number };

if (specialistServiceCount.total === 0) {
    const getSpecialist = db.prepare(
        'SELECT id FROM specialists WHERE specialization = ?'
    );

    const getService = db.prepare(
        'SELECT id FROM services WHERE name = ?'
    );

    const insertLink = db.prepare(
        'INSERT INTO specialist_services (specialist_id, service_id) VALUES (?, ?)'
    );

    const links = [
        ['Hair Stylist', 'Hair Styling'],
        ['Hair Stylist', 'Haircut'],
        ['Makeup Artist', 'Professional Makeup'],
        ['Makeup Artist', 'Evening Makeup'],
        ['Nail Technician', 'Classic Manicure'],
        ['Nail Technician', 'Gel Manicure']
    ];

    for (const [specialization, serviceName] of links) {
        const specialist = getSpecialist.get(specialization) as { id: number };
        const service = getService.get(serviceName) as { id: number };

        insertLink.run(specialist.id, service.id);
    }
}
// Add 10 test appointments if table is empty
const appointmentCount = db.prepare(
    'SELECT COUNT(*) as total FROM appointments'
).get() as { total: number };

if (appointmentCount.total === 1) {
    const insertAppointment = db.prepare(`
    INSERT INTO appointments
    (client_name, phone, email, service, specialist_id, appointment_date, appointment_time, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

    const testAppointments = [
        ['Emily Carter', '+77010000001', 'emily@mail.com', 'Classic Manicure', 3, '2026-11-25', '10:00', ''],
        ['Olivia Brown', '+77010000002', 'olivia@mail.com', 'Hair Styling', 1, '2026-11-25', '11:00', ''],
        ['Sophia Wilson', '+77010000003', 'sophia@mail.com', 'Professional Makeup', 2, '2026-11-26', '12:00', ''],
        ['Ava Johnson', '+77010000004', 'ava@mail.com', 'Classic Manicure', 3, '2026-11-26', '13:00', ''],
        ['Mia Davis', '+77010000005', 'mia@mail.com', 'Hair Styling', 1, '2026-11-27', '14:00', ''],
        ['Isabella Miller', '+77010000006', 'isabella@mail.com', 'Professional Makeup', 2, '2026-11-27', '15:00', ''],
        ['Amelia Garcia', '+77010000007', 'amelia@mail.com', 'Classic Manicure', 3, '2026-11-28', '10:00', ''],
        ['Charlotte Martinez', '+77010000008', 'charlotte@mail.com', 'Hair Styling', 1, '2026-11-28', '11:00', ''],
        ['Harper Anderson', '+77010000009', 'harper@mail.com', 'Professional Makeup', 2, '2026-11-29', '12:00', ''],
        ['Evelyn Thomas', '+77010000010', 'evelyn@mail.com', 'Classic Manicure', 3, '2026-11-29', '13:00', '']
    ];

    for (const appointment of testAppointments) {
        insertAppointment.run(...appointment);
    }
}
const clientUpdates = [
    ['Айдана Қасымова', 'aidana@mail.com', 'emily@mail.com'],
    ['Аружан Төлегенова', 'aruzhan@mail.com', 'olivia@mail.com'],
    ['Динара Әбілова', 'dinara@mail.com', 'sophia@mail.com'],
    ['Мадина Омарова', 'madina@mail.com', 'ava@mail.com'],
    ['Әлия Сейітова', 'aliya@mail.com', 'mia@mail.com'],
    ['Жанель Бекова', 'zhanel@mail.com', 'isabella@mail.com'],
    ['Назерке Ермекова', 'nazerke@mail.com', 'amelia@mail.com'],
    ['Камилла Жұмабекова', 'kamilla@mail.com', 'charlotte@mail.com'],
    ['Асель Рахимова', 'assel@mail.com', 'harper@mail.com'],
    ['Ақбота Исмаилова', 'akbota@mail.com', 'evelyn@mail.com']
];

const updateClient = db.prepare(
    'UPDATE appointments SET client_name = ?, email = ? WHERE email = ?'
);

for (const [name, newEmail, oldEmail] of clientUpdates) {
    updateClient.run(name, newEmail, oldEmail);
}
// Get specialists
app.get('/api/specialists', (req, res) => {
    const specialists = db.prepare('SELECT * FROM specialists').all();
    res.json(specialists);
});

// Get services
app.get('/api/services', (req, res) => {
    const services = db.prepare('SELECT * FROM services').all();
    res.json(services);
});

// Get specialists by service
app.get('/api/specialists-by-service/:serviceId', (req, res) => {
    const serviceId = Number(req.params.serviceId);

    const specialists = db.prepare(`
        SELECT specialists.*
        FROM specialists
        INNER JOIN specialist_services
        ON specialists.id = specialist_services.specialist_id
        WHERE specialist_services.service_id = ?
    `).all(serviceId);

    res.json(specialists);
});

// Get available time slots
app.get('/api/available-times', (req, res) => {
    const { specialistId, date, serviceId } = req.query;

    if (!specialistId || !date || !serviceId) {
        return res.status(400).json({
            error: 'Specialist, date and service are required.'
        });
    }

    const selectedService = db.prepare(
        'SELECT duration FROM services WHERE id = ?'
    ).get(Number(serviceId)) as { duration: number } | undefined;

    if (!selectedService) {
        return res.status(404).json({
            error: 'Service not found.'
        });
    }

    const existingAppointments = db.prepare(`
        SELECT appointments.appointment_time, services.duration
        FROM appointments
        LEFT JOIN services ON appointments.service = services.name
        WHERE appointments.specialist_id = ?
        AND appointments.appointment_date = ?
    `).all(Number(specialistId), date) as {
        appointment_time: string;
        duration: number | null;
    }[];

    const startTimes = [
        '09:00', '10:00', '11:00', '12:00',
        '13:00', '14:00', '15:00', '16:00',
        '17:00', '18:00'
    ];

    const availableTimes = startTimes.filter((time) => {
        const start = timeToMinutes(time);
        const end = start + selectedService.duration;

        return !existingAppointments.some((appointment) => {
            const existingStart = timeToMinutes(appointment.appointment_time);
            const existingDuration = appointment.duration ?? 60;
            const existingEnd = existingStart + existingDuration;

            return start < existingEnd && end > existingStart;
        });
    });

    res.json(availableTimes);
});

// Convert time to minutes
function timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}

// Get appointments
app.get('/api/appointments', (req, res) => {
    const appointments = db.prepare(`
        SELECT appointments.*, specialists.name AS specialist_name
        FROM appointments
        LEFT JOIN specialists ON appointments.specialist_id = specialists.id
        ORDER BY appointments.id DESC
    `).all();

    res.json(appointments);
});

// Add appointment with availability check
app.post('/api/appointments', (req, res) => {
    const {
        name, phone, email, service,
        specialist, date, time, notes
    } = req.body;

    if (!name || !phone || !service || !date || !time || !specialist) {
        return res.status(400).json({
            error: 'Please fill in all required fields.'
        });
    }

    const selectedService = db.prepare(
        'SELECT duration FROM services WHERE name = ?'
    ).get(service) as { duration: number } | undefined;

    if (!selectedService) {
        return res.status(400).json({
            error: 'Service not found.'
        });
    }

    const startMinutes = timeToMinutes(time);
    const endMinutes = startMinutes + selectedService.duration;

    const existingAppointments = db.prepare(`
        SELECT appointments.appointment_time, services.duration
        FROM appointments
        LEFT JOIN services ON appointments.service = services.name
        WHERE appointments.specialist_id = ?
        AND appointments.appointment_date = ?
    `).all(Number(specialist), date) as {
        appointment_time: string;
        duration: number | null;
    }[];

    const conflict = existingAppointments.some((appointment) => {
        const existingStart = timeToMinutes(appointment.appointment_time);
        const existingDuration = appointment.duration ?? 60;
        const existingEnd = existingStart + existingDuration;

        return startMinutes < existingEnd && endMinutes > existingStart;
    });

    if (conflict) {
        return res.status(409).json({
            error: 'This specialist already has an appointment at this time.'
        });
    }

    const result = db.prepare(`
        INSERT INTO appointments
        (client_name, phone, email, service, specialist_id,
        appointment_date, appointment_time, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
        name,
        phone,
        email || '',
        service,
        Number(specialist),
        date,
        time,
        notes || ''
    );

    res.status(201).json({
        message: 'Appointment created successfully!',
        id: result.lastInsertRowid
    });
});

// Update appointment
app.put('/api/appointments/:id', (req, res) => {
    const id = Number(req.params.id);

    const {
        name, phone, email, service,
        specialist, date, time, notes
    } = req.body;

    if (!name || !phone || !service || !date || !time || !specialist) {
        return res.status(400).json({
            error: 'Please fill in all required fields.'
        });
    }

    const selectedService = db.prepare(
        'SELECT duration FROM services WHERE name = ?'
    ).get(service) as { duration: number } | undefined;

    if (!selectedService) {
        return res.status(400).json({
            error: 'Service not found.'
        });
    }

    const startMinutes = timeToMinutes(time);
    const endMinutes = startMinutes + selectedService.duration;

    const existingAppointments = db.prepare(`
        SELECT appointments.id, appointments.appointment_time, services.duration
        FROM appointments
        LEFT JOIN services ON appointments.service = services.name
        WHERE appointments.specialist_id = ?
        AND appointments.appointment_date = ?
        AND appointments.id != ?
    `).all(Number(specialist), date, id) as {
        id: number;
        appointment_time: string;
        duration: number | null;
    }[];

    const conflict = existingAppointments.some((appointment) => {
        const existingStart = timeToMinutes(appointment.appointment_time);
        const existingDuration = appointment.duration ?? 60;
        const existingEnd = existingStart + existingDuration;

        return startMinutes < existingEnd && endMinutes > existingStart;
    });

    if (conflict) {
        return res.status(409).json({
            error: 'This specialist already has an appointment at this time.'
        });
    }

    db.prepare(`
        UPDATE appointments
        SET client_name = ?,
            phone = ?,
            email = ?,
            service = ?,
            specialist_id = ?,
            appointment_date = ?,
            appointment_time = ?,
            notes = ?
        WHERE id = ?
    `).run(
        name,
        phone,
        email || '',
        service,
        Number(specialist),
        date,
        time,
        notes || '',
        id
    );

    res.json({
        message: 'Appointment updated successfully!'
    });
});


// Delete appointment
app.delete('/api/appointments/:id', (req, res) => {
    const id = Number(req.params.id);

    const result = db.prepare(
        'DELETE FROM appointments WHERE id = ?'
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            error: 'Appointment not found.'
        });
    }

    res.json({
        message: 'Appointment deleted successfully!'
    });
});

app.listen(3001, () => {
    console.log('Server is running on http://localhost:3001');
});
