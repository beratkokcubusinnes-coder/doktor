import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const SERVICES_FILE = path.join(process.cwd(), 'src/data/services.json');

// Ensure directory and file exist
if (!fs.existsSync(path.dirname(SERVICES_FILE))) {
    fs.mkdirSync(path.dirname(SERVICES_FILE), { recursive: true });
}
if (!fs.existsSync(SERVICES_FILE)) {
    fs.writeFileSync(SERVICES_FILE, JSON.stringify([], null, 2));
}

export async function GET() {
    try {
        const data = fs.readFileSync(SERVICES_FILE, 'utf8');
        return NextResponse.json(JSON.parse(data));
    } catch (error) {
        return NextResponse.json({ error: 'Failed to read services' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const services = await request.json();
        fs.writeFileSync(SERVICES_FILE, JSON.stringify(services, null, 2));
        return NextResponse.json({ message: 'Services saved successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save services' }, { status: 500 });
    }
}
