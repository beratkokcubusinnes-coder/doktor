import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const BLOG_FILE = path.join(process.cwd(), 'src/data/blog.json');

// Ensure directory and file exist
if (!fs.existsSync(path.dirname(BLOG_FILE))) {
    fs.mkdirSync(path.dirname(BLOG_FILE), { recursive: true });
}
if (!fs.existsSync(BLOG_FILE)) {
    fs.writeFileSync(BLOG_FILE, JSON.stringify({ posts: [], categories: [] }, null, 2));
}

export async function GET() {
    try {
        const data = fs.readFileSync(BLOG_FILE, 'utf8');
        return NextResponse.json(JSON.parse(data));
    } catch (error) {
        return NextResponse.json({ error: 'Failed to read blog data' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const blogData = await request.json();
        fs.writeFileSync(BLOG_FILE, JSON.stringify(blogData, null, 2));
        return NextResponse.json({ message: 'Blog data saved successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save blog data' }, { status: 500 });
    }
}
