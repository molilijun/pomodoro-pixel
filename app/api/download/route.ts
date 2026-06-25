import { NextResponse } from 'next/server';

export async function GET() {
  // Redirect to the latest GitHub release
  return NextResponse.redirect(
    'https://github.com/molilijun/pomodoro-pixel/releases/download/v1.0.1/Pomodoro.Pixel_1.0.0_x64-setup.exe'
  );
}
