import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const CONTACT_FILE = path.join(process.cwd(), 'src/data/contact_messages.json');

// Ensure directory and file exist
if (!fs.existsSync(path.dirname(CONTACT_FILE))) {
    fs.mkdirSync(path.dirname(CONTACT_FILE), { recursive: true });
}

export async function GET() {
    try {
        if (!fs.existsSync(CONTACT_FILE)) {
            return NextResponse.json([]);
        }
        const data = fs.readFileSync(CONTACT_FILE, 'utf8');
        return NextResponse.json(JSON.parse(data));
    } catch (error) {
        return NextResponse.json({ error: 'Failed to read contact messages' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const messages = await request.json();
        fs.writeFileSync(CONTACT_FILE, JSON.stringify(messages, null, 2));
        return NextResponse.json({ message: 'Contact messages saved successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save contact messages' }, { status: 500 });
    }
}
