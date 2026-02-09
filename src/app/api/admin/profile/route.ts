import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const profilePath = path.join(process.cwd(), 'src/data/admin-profile.json');
const envPath = path.join(process.cwd(), '.env');

export async function GET() {
    try {
        const data = fs.readFileSync(profilePath, 'utf8');
        return NextResponse.json(JSON.parse(data));
    } catch (error) {
        return NextResponse.json({ name: "Admin", username: "admin", avatar: "" });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, avatar, password, username } = body;

        // Update JSON profile
        const currentData = JSON.parse(fs.readFileSync(profilePath, 'utf8'));
        const newData = {
            ...currentData,
            name: name || currentData.name,
            avatar: avatar !== undefined ? avatar : currentData.avatar,
            username: username || currentData.username
        };
        fs.writeFileSync(profilePath, JSON.stringify(newData, null, 2));

        // Update Password in .env if provided
        if (password) {
            let envContent = fs.readFileSync(envPath, 'utf8');

            // Update username in .env if changed
            if (username) {
                envContent = envContent.replace(/ADMIN_USERNAME=.*/, `ADMIN_USERNAME=${username}`);
            }

            // Update password in .env
            envContent = envContent.replace(/ADMIN_PASSWORD=.*/, `ADMIN_PASSWORD=${password}`);

            fs.writeFileSync(envPath, envContent);
        } else if (username) {
            // Only update username if provided without password
            let envContent = fs.readFileSync(envPath, 'utf8');
            envContent = envContent.replace(/ADMIN_USERNAME=.*/, `ADMIN_USERNAME=${username}`);
            fs.writeFileSync(envPath, envContent);
        }

        return NextResponse.json({ success: true, message: 'Profil başarıyla güncellendi' });
    } catch (error) {
        console.error('Profile update error:', error);
        return NextResponse.json({ success: false, message: 'Bir hata oluştu' }, { status: 500 });
    }
}
