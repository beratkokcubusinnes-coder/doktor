import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const APPOINTMENTS_FILE = path.join(process.cwd(), 'src/data/appointments.json');

// Ensure directory and file exist
if (!fs.existsSync(path.dirname(APPOINTMENTS_FILE))) {
    fs.mkdirSync(path.dirname(APPOINTMENTS_FILE), { recursive: true });
}
if (!fs.existsSync(APPOINTMENTS_FILE)) {
    fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify([], null, 2));
}

export async function GET() {
    try {
        const data = fs.readFileSync(APPOINTMENTS_FILE, 'utf8');
        return NextResponse.json(JSON.parse(data));
    } catch (error) {
        return NextResponse.json({ error: 'Failed to read appointments' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const newAppointment = await request.json();
        const data = fs.readFileSync(APPOINTMENTS_FILE, 'utf8');
        const appointments = JSON.parse(data);

        const appointmentWithId = {
            ...newAppointment,
            id: Date.now().toString(),
            status: 'Beklemede',
            createdAt: new Date().toISOString()
        };

        appointments.unshift(appointmentWithId);
        fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2));

        return NextResponse.json(appointmentWithId);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save appointment' }, { status: 500 });
    }
}

export async function PATCH(request: NextRequest) {
    try {
        const { id, status } = await request.json();
        const data = fs.readFileSync(APPOINTMENTS_FILE, 'utf8');
        let appointments = JSON.parse(data);

        appointments = appointments.map((app: any) =>
            app.id === id ? { ...app, status } : app
        );

        fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2));
        return NextResponse.json({ message: 'Status updated' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update appointment' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) return NextResponse.json({ error: 'Missing ID' }, { status: 400 });

        const data = fs.readFileSync(APPOINTMENTS_FILE, 'utf8');
        let appointments = JSON.parse(data);

        appointments = appointments.filter((app: any) => app.id !== id);

        fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2));
        return NextResponse.json({ message: 'Appointment deleted' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete appointment' }, { status: 500 });
    }
}
