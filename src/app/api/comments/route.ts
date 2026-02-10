import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const COMMENTS_FILE = path.join(process.cwd(), 'src/data/comments.json');

// Ensure directory and file exist
if (!fs.existsSync(path.dirname(COMMENTS_FILE))) {
    fs.mkdirSync(path.dirname(COMMENTS_FILE), { recursive: true });
}

export async function GET() {
    try {
        if (!fs.existsSync(COMMENTS_FILE)) {
            return NextResponse.json([]);
        }
        const data = fs.readFileSync(COMMENTS_FILE, 'utf8');
        return NextResponse.json(JSON.parse(data));
    } catch (error) {
        return NextResponse.json({ error: 'Failed to read comments' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const comments = await request.json();
        fs.writeFileSync(COMMENTS_FILE, JSON.stringify(comments, null, 2));
        return NextResponse.json({ message: 'Comments saved successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save comments' }, { status: 500 });
    }
}
