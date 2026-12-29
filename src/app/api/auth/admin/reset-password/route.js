import { NextResponse } from 'next/server';
import { User } from '@/db/models/User.js';
import { logActivity } from '@/server/utils/auditLogger.js';

export async function POST(req) {
  try {
    const { token, password } = await req.json();
    if (!token || !password) {
      return NextResponse.json({ error: 'Token and new password are required.' }, { status: 400 });
    }
    if (String(password).length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters.' }, { status: 400 });
    }
    const user = await User.findOne({ where: { resetToken: token, role: 'admin' } });
    if (!user || !user.resetTokenExpires || new Date() > new Date(user.resetTokenExpires)) {
      return NextResponse.json({ error: 'Invalid or expired reset link.' }, { status: 400 });
    }
    user.password = password;
    user.resetToken = null;
    user.resetTokenExpires = null;
    user.is_verified = true;
    await user.save();
    await logActivity('ADMIN_PASSWORD_RESET', user.id, { email: user.email }, req);
    return NextResponse.json({ message: 'Password reset successful. You can now sign in.' });
  } catch (error) {
    console.error('Admin reset password error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
