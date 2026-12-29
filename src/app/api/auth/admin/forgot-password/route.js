import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { User } from '@/db/models/User.js';
import { sendPasswordResetEmail } from '@/server/utils/sendEmail.js';
import { logActivity } from '@/server/utils/auditLogger.js';

export async function POST(req) {
  try {
    const { email } = await req.json();
    const trimmedEmail = (email || '').toLowerCase().trim();
    const generic = { message: 'If an admin account exists for that email, a reset link has been sent.' };
    if (!trimmedEmail) return NextResponse.json({ error: 'Email is required.' }, { status: 400 });

    const user = await User.findOne({ where: { email: trimmedEmail, role: 'admin' } });
    if (user) {
      user.resetToken = crypto.randomBytes(32).toString('hex');
      user.resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000);
      await user.save();
      try {
        await sendPasswordResetEmail(user.email, user.resetToken, user.full_name);
      } catch (err) {
        console.error('Failed to send admin reset email:', err);
      }
      await logActivity('ADMIN_PASSWORD_RESET_REQUESTED', user.id, { email: user.email }, req);
    }
    return NextResponse.json(generic);
  } catch (error) {
    console.error('Admin forgot password error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
