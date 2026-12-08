import { useEffect, useState } from 'react';
import './Appointments.css';

interface Appointment {
    id: number;
    client_name: string;
    phone: string;
    email: string;
    service: string;
    specialist_id: number | null;
    specialist_name: string | null;
    appointment_date: string;
    appointment_time: string;
    notes: string;
}

interface Specialist {
    id: number;
    name: string;
    specialization: string;
}

function Appointments() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [specialists, setSpecialists] = useState<Specialist[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedSpecialist, setSelectedSpecialist] = useState('');
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editForm, setEditForm] = useState<Appointment | null>(null);
    const [message, setMessage] = useState('');

    const services = [
        'Classic Manicure',
        'Gel Manicure',
        'Hair Styling',
        'Haircut',
        'Professional Makeup',
        'Evening Makeup',
    ];

    const loadAppointments = async () => {
        const response = await fetch('http://localhost:3001/api/appointments');

        if (!response.ok) {
            throw new Error('Failed to load appointments');
        }

        const data = await response.json();
        setAppointments(data);
    };

    useEffect(() => {
        Promise.all([
            fetch('http://localhost:3001/api/appointments'),
            fetch('http://localhost:3001/api/specialists'),
        ])
            .then(async ([appointmentsResponse, specialistsResponse]) => {
                if (!appointmentsResponse.ok || !specialistsResponse.ok) {
                    throw new Error('Failed to load data');
                }

                const appointmentsData = await appointmentsResponse.json();
                const specialistsData = await specialistsResponse.json();

                setAppointments(appointmentsData);
                setSpecialists(specialistsData);
            })
            .catch((error) => console.error(error))
            .finally(() => setLoading(false));
    }, []);

    const filteredAppointments = appointments.filter((appointment) => {
        const searchTerm = search.toLowerCase();

        const matchesSearch =
            appointment.client_name.toLowerCase().includes(searchTerm) ||
            appointment.phone.toLowerCase().includes(searchTerm) ||
            appointment.service.toLowerCase().includes(searchTerm) ||
            (appointment.specialist_name || '').toLowerCase().includes(searchTerm);

        const matchesDate =
            selectedDate === '' || appointment.appointment_date === selectedDate;

        const matchesSpecialist =
            selectedSpecialist === '' ||
            appointment.specialist_name === selectedSpecialist;

        return matchesSearch && matchesDate && matchesSpecialist;
    });

    const startEditing = (appointment: Appointment) => {
        setEditingId(appointment.id);
        setEditForm({ ...appointment });
        setMessage('');
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditForm(null);
    };

    const handleEditChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        if (!editForm) return;

        setEditForm({
            ...editForm,
            [e.target.name]: e.target.value,
        });
    };

    const saveAppointment = async () => {
        if (!editForm) return;

        try {
            const response = await fetch(
                `http://localhost:3001/api/appointments/${editForm.id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        name: editForm.client_name,
                        phone: editForm.phone,
                        email: editForm.email,
                        service: editForm.service,
                        specialist: editForm.specialist_id,
                        date: editForm.appointment_date,
                        time: editForm.appointment_time,
                        notes: editForm.notes,
                    }),
                }
            );

            const text = await response.text();

            let data;

            try {
                data = JSON.parse(text);
            } catch {
                data = { error: text };
            }

            if (response.status === 409) {
                setMessage(data.error || 'This time is already booked.');
                return;
            }

            if (!response.ok) {
                setMessage(data.error || `Server error: ${response.status}`);
                return;
            }

            await loadAppointments();
            setEditingId(null);
            setEditForm(null);
            setMessage('Appointment updated successfully!');
        } catch (error) {
            console.error(error);
            setMessage(
                error instanceof Error
                    ? error.message
                    : 'Unknown error while updating appointment.'
            );
        }
    };

    const deleteAppointment = async (id: number) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this appointment?'
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `http://localhost:3001/api/appointments/${id}`,
                {
                    method: 'DELETE',
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to delete appointment');
            }

            await loadAppointments();
            setMessage('Appointment deleted successfully!');
        } catch (error) {
            console.error(error);
            setMessage('Error deleting appointment.');
        }
    };

    return (
        <div className="appointments-page">
            <div className="appointments-header">
                <p className="appointments-label">ÉCLAT BEAUTY SALON & SPA</p>
                <h1>Appointments Dashboard</h1>
                <p>Manage and view all salon bookings.</p>
            </div>

            {message && (
                <p style={{ padding: '15px', color: '#713b49' }}>
                    {message}
                </p>
            )}

            <div className="appointments-filters">
                <div className="appointments-search">
                    <input
                        type="text"
                        placeholder="Search by client, phone, service or specialist..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="appointments-date-filter">
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                    />

                    {selectedDate && (
                        <button onClick={() => setSelectedDate('')}>
                            Clear Date
                        </button>
                    )}
                </div>

                <div className="appointments-specialist-filter">
                    <select
                        value={selectedSpecialist}
                        onChange={(e) => setSelectedSpecialist(e.target.value)}
                    >
                        <option value="">All specialists</option>
                        <option value="Anna Smith">Anna Smith</option>
                        <option value="Maria Brown">Maria Brown</option>
                        <option value="Sofia Davis">Sofia Davis</option>
                    </select>

                    {selectedSpecialist && (
                        <button onClick={() => setSelectedSpecialist('')}>
                            Clear
                        </button>
                    )}
                </div>
            </div>

            <div className="appointments-table-container">
                {loading ? (
                    <p>Loading appointments...</p>
                ) : (
                    <table className="appointments-table">
                        <thead>
                            <tr>
                                <th>Client</th>
                                <th>Phone</th>
                                <th>Service</th>
                                <th>Specialist</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredAppointments.map((appointment) => (
                                <tr key={appointment.id}>
                                    {editingId === appointment.id && editForm ? (
                                        <>
                                            <td>
                                                <input
                                                    name="client_name"
                                                    value={editForm.client_name}
                                                    onChange={handleEditChange}
                                                />
                                            </td>

                                            <td>
                                                <input
                                                    name="phone"
                                                    value={editForm.phone}
                                                    onChange={handleEditChange}
                                                />
                                            </td>

                                            <td>
                                                <select
                                                    name="service"
                                                    value={editForm.service}
                                                    onChange={handleEditChange}
                                                >
                                                    {services.map((service) => (
                                                        <option key={service} value={service}>
                                                            {service}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>

                                            <td>
                                                <select
                                                    name="specialist_id"
                                                    value={editForm.specialist_id ?? ''}
                                                    onChange={handleEditChange}
                                                >
                                                    <option value="">Select specialist</option>

                                                    {specialists.map((specialist) => (
                                                        <option
                                                            key={specialist.id}
                                                            value={specialist.id}
                                                        >
                                                            {specialist.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>

                                            <td>
                                                <input
                                                    type="date"
                                                    name="appointment_date"
                                                    value={editForm.appointment_date}
                                                    onChange={handleEditChange}
                                                />
                                            </td>

                                            <td>
                                                <input
                                                    type="time"
                                                    name="appointment_time"
                                                    value={editForm.appointment_time}
                                                    onChange={handleEditChange}
                                                />
                                            </td>

                                            <td>
                                                <div className="appointment-actions">
                                                    <button
                                                        className="appointment-save-btn"
                                                        onClick={saveAppointment}
                                                    >
                                                        Save
                                                    </button>

                                                    <button
                                                        className="appointment-cancel-btn"
                                                        onClick={cancelEditing}
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td>{appointment.client_name}</td>
                                            <td>{appointment.phone}</td>
                                            <td>{appointment.service}</td>
                                            <td>
                                                {appointment.specialist_name || 'Not selected'}
                                            </td>
                                            <td>{appointment.appointment_date}</td>
                                            <td>{appointment.appointment_time}</td>

                                            <td>
                                                <div className="appointment-actions">
                                                    <button
                                                        className="appointment-edit-btn"
                                                        onClick={() => startEditing(appointment)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="appointment-delete-btn"
                                                        onClick={() => deleteAppointment(appointment.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {!loading && filteredAppointments.length === 0 && (
                    <p>No appointments found.</p>
                )}
            </div>

            <p className="appointments-count">
                Showing {filteredAppointments.length} of {appointments.length} appointments
            </p>
        </div>
    );
}

export default Appointments;