import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const MENU_FILE = path.join(process.cwd(), 'src/data/menu.json');

// Ensure directory and file exist
if (!fs.existsSync(path.dirname(MENU_FILE))) {
    fs.mkdirSync(path.dirname(MENU_FILE), { recursive: true });
}

export async function GET() {
    try {
        if (!fs.existsSync(MENU_FILE)) {
            return NextResponse.json([]);
        }
        const data = fs.readFileSync(MENU_FILE, 'utf8');
        return NextResponse.json(JSON.parse(data));
    } catch (error) {
        return NextResponse.json({ error: 'Failed to read menu' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const menuItems = await request.json();
        fs.writeFileSync(MENU_FILE, JSON.stringify(menuItems, null, 2));
        return NextResponse.json({ message: 'Menu saved successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save menu' }, { status: 500 });
    }
}
