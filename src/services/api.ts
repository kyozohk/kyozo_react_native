import Constants from 'expo-constants';

const API_BASE = Constants.expoConfig?.extra?.apiBaseUrl || 'http://localhost:9003';

export async function sendVerificationCode(email: string, name: string) {
  try {
    const response = await fetch(`${API_BASE}/api/mobile/send-verification`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name }),
    });

    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error('Send verification error:', error);
    return { success: false, message: error.message || 'Failed to send verification code.' };
  }
}

export async function sendWelcomeEmail(email: string, name: string) {
  try {
    const response = await fetch(`${API_BASE}/api/mobile/send-welcome`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('Welcome email failed:', error);
    return { success: false };
  }
}
