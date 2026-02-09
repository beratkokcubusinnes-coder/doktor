import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
    try {
        const { lang, translations } = await request.json();

        if (!lang || !translations) {
            return NextResponse.json({ error: 'Language and translations are required' }, { status: 400 });
        }

        // Path to the dictionary file
        const filePath = path.join(process.cwd(), 'src', 'dictionaries', `${lang}.json`);

        // Check if file exists
        if (!fs.existsSync(filePath)) {
            return NextResponse.json({ error: `Dictionary file for ${lang} not found` }, { status: 404 });
        }

        // Write the updated translations to the file
        // Using 2 spaces for formatting to match the existing files
        fs.writeFileSync(filePath, JSON.stringify(translations, null, 4), 'utf8');

        return NextResponse.json({ message: `Translations for ${lang} updated successfully` });
    } catch (error: any) {
        console.error('Error saving translations:', error);
        return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
    }
}
