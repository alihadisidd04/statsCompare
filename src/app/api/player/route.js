// src/app/api/player/route.js
import { NextResponse } from 'next/server';
import { playersDB } from './database';

export async function GET(request) {
    // 1. Get the name from the URL (e.g., ?name=babar)
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name')?.toLowerCase();

    if (!name) {
        return NextResponse.json({ error: "Name required" }, { status: 400 });
    }

    // 2. Simulate "Network Delay" (makes it feel like a real API)
    await new Promise(resolve => setTimeout(resolve, 800));

    // 3. Smart Search: Find a player that *includes* the search text
    const player = playersDB.find(p => p.name.toLowerCase().includes(name));

    if (player) {
        return NextResponse.json(player);
    } else {
        return NextResponse.json({ error: "Player not found" }, { status: 404 });
    }
}