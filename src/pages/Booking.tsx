
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CalendarDays, Clock, CheckCircle } from 'lucide-react';
import './Booking.css';

interface Service {
    id: number;
    name: string;
    category: string;
    duration: number;
    price: number;
}

interface Specialist {
    id: number;
    name: string;
    specialization: string;
}
function Booking() {
    const location = useLocation();
    const [services, setServices] = useState<Service[]>([]);
    const [specialists, setSpecialists] = useState<Specialist[]>([]);
    const [availableTimes, setAvailableTimes] = useState<string[]>([]);
    const [loadingTimes, setLoadingTimes] = useState(false);

    useEffect(() => {
        fetch('http://localhost:3001/api/services')
            .then((response) => response.json())
            .then((data) => setServices(data))
            .catch((error) => console.error('Error loading services:', error));
    }, []);

    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        service: location.state?.service || '',
        specialist: '',
        date: '',
        time: '',
        notes: '',
    });

    useEffect(() => {
        const selectedService = services.find(
            (service) => service.name === form.service
        );

        if (!selectedService) {
            setSpecialists([]);
            return;
        }

        fetch(`http://localhost:3001/api/specialists-by-service/${selectedService.id}`)
            .then((response) => response.json())
            .then((data) => setSpecialists(data))
            .catch((error) => console.error('Error loading specialists:', error));
    }, [form.service, services]);

    useEffect(() => {
        const selectedService = services.find(
            (service) => service.name === form.service
        );

        if (!form.specialist || !form.date || !selectedService) {
            setAvailableTimes([]);
            return;
        }

        setLoadingTimes(true);
        setAvailableTimes([]);

        fetch(
            `http://localhost:3001/api/available-times?specialistId=${form.specialist}&date=${form.date}&serviceId=${selectedService.id}`
        )
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to load available times');
                }
                return response.json();
            })
            .then((data: string[]) => setAvailableTimes(data))
            .catch((error) => {
                console.error('Error loading available times:', error);
                setAvailableTimes([]);
            })
            .finally(() => setLoadingTimes(false));
    }, [form.specialist, form.date, form.service, services]);

    const [success, setSuccess] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        if (name === 'service') {
            setForm({
                ...form,
                service: value,
                specialist: '',
                time: '',
            });
        } else if (name === 'specialist' || name === 'date') {
            setForm({
                ...form,
                [name]: value,
                time: '',
            });
        } else {
            setForm({ ...form, [name]: value });
        }

        setSuccess(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:3001/api/appointments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (response.status === 409) {
                alert('This specialist is already booked for this time. Please choose another time.');
                return;
            }

            if (!response.ok) {
                throw new Error(data.error || 'Failed to create appointment');
            }

            setSuccess(true);
        } catch (error) {
            console.error(error);
            alert('Something went wrong. Please try again.');
        }
    };

    return (
        <main className="booking-page">

            <section className="booking-banner">
                <span>YOUR BEAUTY JOURNEY STARTS HERE</span>
                <h1>Book an Appointment</h1>
                <p>Take a moment for yourself. We will take care of the rest.</p>
            </section>

            <section className="booking-section">

                <div className="booking-intro">
                    <span>WELCOME TO ÉCLAT</span>
                    <h2>Make Time for <em>Yourself</em></h2>
                    <p>
                        Schedule your visit with our beauty specialists.
                        Choose your preferred service, date and time.
                    </p>

                    <div className="booking-benefit">
                        <CalendarDays size={20} />
                        <div>
                            <strong>Easy Online Booking</strong>
                            <p>Choose a convenient appointment time.</p>
                        </div>
                    </div>

                    <div className="booking-benefit">
                        <Clock size={20} />
                        <div>
                            <strong>Flexible Schedule</strong>
                            <p>Find a time that works best for you.</p>
                        </div>
                    </div>
                </div>

                <div className="booking-form-wrapper">
                    <div className="form-heading">
                        <span>ÉCLAT BEAUTY SALON & SPA</span>
                        <h2>Appointment Details</h2>
                        <p>Please fill in the information below.</p>
                    </div>

                    {success ? (
                        <div className="booking-success">
                            <CheckCircle size={55} />
                            <h2>Thank You!</h2>
                            <p>Your appointment request has been submitted.</p>
                            <p><strong>Name:</strong> {form.name}</p>
                            <p><strong>Service:</strong> {form.service}</p>
                            <p><strong>Date:</strong> {form.date}</p>
                            <p><strong>Time:</strong> {form.time}</p>
                            <button onClick={() => setSuccess(false)}>
                                Make Another Booking
                            </button>
                        </div>
                    ) : (
                        <form className="booking-form" onSubmit={handleSubmit}>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Full Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your full name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Phone Number *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="+7 (___) ___-__-__"
                                        value={form.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="example@email.com"
                                    value={form.email}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Select Service *</label>
                                <select
                                    name="service"
                                    value={form.service}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Choose a service</option>
                                    {services.map((service) => (
                                        <option key={service.id} value={service.name}>
                                            {service.name} — {service.price} ₸ ({service.duration} min)
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Choose Specialist *</label>
                                <select
                                    name="specialist"
                                    value={form.specialist}
                                    onChange={handleChange}
                                    required
                                    disabled={!form.service || specialists.length === 0}
                                >
                                    <option value="">
                                        {!form.service
                                            ? 'First choose a service'
                                            : 'Choose a specialist'}
                                    </option>

                                    {specialists.map((specialist) => (
                                        <option key={specialist.id} value={specialist.id}>
                                            {specialist.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Appointment Date *</label>
                                    <input
                                        type="date"
                                        name="date"
                                        min={new Date().toLocaleDateString('en-CA')}
                                        value={form.date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Appointment Time *</label>
                                    <select
                                        name="time"
                                        value={form.time}
                                        onChange={handleChange}
                                        required
                                        disabled={!form.specialist || !form.date || loadingTimes}
                                    >
                                        <option value="">
                                            {!form.specialist || !form.date
                                                ? 'Choose specialist and date first'
                                                : loadingTimes
                                                    ? 'Loading available times...'
                                                    : availableTimes.length === 0
                                                        ? 'No available times'
                                                        : 'Choose time'}
                                        </option>

                                        {availableTimes.map((time) => (
                                            <option key={time} value={time}>
                                                {time}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Additional Notes</label>
                                <textarea
                                    name="notes"
                                    placeholder="Any special requests?"
                                    rows={3}
                                    value={form.notes}
                                    onChange={handleChange}
                                />
                            </div>

                            <button type="submit" className="submit-booking">
                                Confirm Appointment
                            </button>

                            <p className="form-disclaimer">
                                * Required fields. Your information will be used
                                to process your appointment request.
                            </p>

                        </form>
                    )}
                </div>

            </section>
        </main>
    );
}

export default Booking;
