export function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export function getEmailVerifyOtpHtml(email, otp) {
    return EMAIL_VERIFY_TEMPLATE.replace('{{email}}', email).replace('{{otp}}', otp);
}

export function getPasswordResetOtpHtml(email, otp) {
    return PASSWORD_RESET_TEMPLATE.replace('{{email}}', email).replace('{{otp}}', otp);
}

export function getWelcomeEmailHtml(fullName, url) {
    return WELCOME_EMAIL_TEMPLATE.replace(/{{fullName}}/g, fullName).replace(/{{url}}/g, url);
}

const WELCOME_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome</title>
</head>
<body style="margin:0; padding:0; background:#f4f6fb; font-family:Arial, Helvetica, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f6fb; padding:20px 0;">
    <tr>
      <td align="center">

        <!-- Container -->
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.05);">

          <!-- Header -->
          <tr>
            <td style="background:#6c63ff; padding:20px; text-align:center; color:#ffffff; font-size:20px; font-weight:bold;">
              Auth App
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:30px; text-align:center; color:#333;">
              <h1 style="margin:0 0 15px; font-size:24px;">Welcome to Our App</h1>

              <p style="margin:0 0 20px; font-size:15px; color:#555;">
                Hello,
                <span style="display:inline-block; background:#6c63ff; color:#fff; padding:6px 14px; border-radius:20px; font-size:14px;">
                  {{fullName}}
                </span>
              </p>

              <p style="margin:0 0 25px; font-size:14px; color:#666; line-height:1.6;">
                Thank you for joining us. Your account has been successfully created.
                You can now explore all features and get started right away.
              </p>

              <a href="{{url}}" style="display:inline-block; padding:12px 24px; background:#6c63ff; color:#ffffff; text-decoration:none; border-radius:25px; font-size:14px; font-weight:bold;">
                Get Started
              </a>

              <!-- Divider -->
              <hr style="border:none; border-top:1px solid #eee; margin:30px 0;">

              <p style="font-size:12px; color:#999; margin:0;">
                If you did not create this account, please ignore this email.
              </p>
            </td>
          </tr>

        </table>

        <!-- Footer -->
        <table width="600" cellpadding="10" cellspacing="0" border="0">
          <tr>
            <td align="center" style="font-size:12px; color:#aaa;">
              © 2026 Auth App. All rights reserved.
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>
</body>
</html>
`


const EMAIL_VERIFY_TEMPLATE = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email Verification</title>
</head>
<body style="margin:0; padding:0; background:#f4f6fb; font-family:Arial, Helvetica, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f6fb; padding:20px 0;">
    <tr>
      <td align="center">

        <!-- Container -->
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.05);">

          <!-- Header -->
          <tr>
            <td style="background:#6c63ff; padding:20px; text-align:center; color:#ffffff; font-size:20px; font-weight:bold;">
              Auth App
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:30px; text-align:center; color:#333;">
              <h1 style="margin:0 0 15px; font-size:22px;">Verify Your Email</h1>

              <p style="margin:0 0 15px; font-size:14px; color:#555;">
                You are one step away from activating your account.
              </p>

              <p style="margin:0 0 20px; font-size:14px; color:#555;">
                Email:
                <span style="color:#6c63ff; font-weight:bold;">{{email}}</span>
              </p>

              <p style="margin:0 0 10px; font-size:14px; font-weight:600; color:#333;">
                Use the OTP below to verify your account:
              </p>

              <!-- OTP Box -->
              <div style="display:inline-block; padding:12px 24px; background:#6c63ff; color:#ffffff; font-size:20px; letter-spacing:3px; border-radius:8px; font-weight:bold; margin:15px 0;">
                {{otp}}
              </div>

              <p style="margin:20px 0 0; font-size:13px; color:#888;">
                This OTP is valid for 10 minutes.
              </p>

              <!-- Divider -->
              <hr style="border:none; border-top:1px solid #eee; margin:30px 0;">

              <p style="font-size:12px; color:#999; margin:0;">
                If you did not request this, please ignore this email.
              </p>
            </td>
          </tr>

        </table>

        <!-- Footer -->
        <table width="600" cellpadding="10" cellspacing="0" border="0">
          <tr>
            <td align="center" style="font-size:12px; color:#aaa;">
              © 2026 Auth App. All rights reserved.
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>
</body>
</html>
`

export const PASSWORD_RESET_TEMPLATE = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset</title>
</head>
<body style="margin:0; padding:0; background:#f4f6fb; font-family:Arial, Helvetica, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f6fb; padding:20px 0;">
    <tr>
      <td align="center">

        <!-- Container -->
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.05);">

          <!-- Header -->
          <tr>
            <td style="background:#6c63ff; padding:20px; text-align:center; color:#ffffff; font-size:20px; font-weight:bold;">
              Auth App
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:30px; text-align:center; color:#333;">
              <h1 style="margin:0 0 15px; font-size:22px;">Reset Your Password</h1>

              <p style="margin:0 0 15px; font-size:14px; color:#555;">
                We received a request to reset your password.
              </p>

              <p style="margin:0 0 20px; font-size:14px; color:#555;">
                Account:
                <span style="color:#6c63ff; font-weight:bold;">{{email}}</span>
              </p>

              <p style="margin:0 0 10px; font-size:14px; font-weight:600; color:#333;">
                Use the OTP below to reset your password:
              </p>

              <!-- OTP Box -->
              <div style="display:inline-block; padding:12px 24px; background:#6c63ff; color:#ffffff; font-size:20px; letter-spacing:3px; border-radius:8px; font-weight:bold; margin:15px 0;">
                {{otp}}
              </div>

              <p style="margin:20px 0 0; font-size:13px; color:#888;">
                This OTP is valid for 10 minutes.
              </p>

              <!-- Divider -->
              <hr style="border:none; border-top:1px solid #eee; margin:30px 0;">

              <p style="font-size:12px; color:#999; margin:0;">
                If you did not request a password reset, you can safely ignore this email.
              </p>
            </td>
          </tr>

        </table>

        <!-- Footer -->
        <table width="600" cellpadding="10" cellspacing="0" border="0">
          <tr>
            <td align="center" style="font-size:12px; color:#aaa;">
              © 2026 Auth App. All rights reserved.
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>
</body>
</html>
`
