// Usage: GOOGLE_APPLICATION_CREDENTIALS=./svc.json DELEGATED_ADMIN=admin@didgar.net node backend/provision_workspace_user.js "Ali" "Rezaei" "user"
// Note: Install dependency first: npm i googleapis
import { google } from 'googleapis';

async function main() {
  const givenName = process.argv[2];
  const familyName = process.argv[3];
  const username = process.argv[4];
  if (!givenName || !familyName || !username) {
    console.error('Usage: node provision_workspace_user.js <givenName> <familyName> <username>');
    process.exit(1);
  }
  const adminEmail = process.env.DELEGATED_ADMIN;
  if (!adminEmail) {
    throw new Error('Set DELEGATED_ADMIN to an admin email in your Workspace domain');
  }
  const auth = new google.auth.GoogleAuth({
    scopes: ['https://www.googleapis.com/auth/admin.directory.user'],
  });
  const authClient = await auth.getClient();
  // Impersonate delegated admin
  authClient.subject = adminEmail;
  const service = google.admin({ version: 'directory_v1', auth: authClient });
  const res = await service.users.insert({
    requestBody: {
      name: { givenName, familyName },
      primaryEmail: `${username}@didgar.net`,
      password: Math.random().toString(36).slice(2) + 'A1!',
    },
  });
  console.log('Created:', res.data.primaryEmail);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});