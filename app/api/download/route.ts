import { redirect } from 'next/navigation';

export async function GET() {
  redirect('https://github.com/molilijun/pomodoro-pixel/releases/download/v1.0.0/pomodoro-pixel-win32.zip');
}
