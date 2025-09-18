# Email Configuration Guide

## Setting Up Email for Registration System

Your registration system needs email configuration to send OTP verification codes. Here are the steps to set it up:

### Option 1: Gmail (Recommended for Development)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
3. **Add to your `.env` file**:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-digit-app-password
   FROM_EMAIL=your-email@gmail.com
   ```

### Option 2: Outlook/Hotmail

```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
FROM_EMAIL=your-email@outlook.com
```

### Option 3: Custom SMTP Server

```env
SMTP_HOST=your-smtp-server.com
SMTP_PORT=587
SMTP_USER=your-username
SMTP_PASS=your-password
FROM_EMAIL=noreply@yourdomain.com
```

### Option 4: Development Mode (No Email)

If you don't want to set up email right now, the system will:
- ✅ Create user accounts successfully
- ✅ Generate OTP tokens
- ✅ Return the OTP in the API response
- ❌ Skip sending emails

You can manually verify users by checking the console logs or API responses.

### Testing Email Configuration

1. Create a `.env` file in your project root
2. Add the email configuration variables
3. Restart your development server
4. Try registering a new user
5. Check the console for SMTP connection status

### Troubleshooting

- **Connection refused**: Check if SMTP_HOST and SMTP_PORT are correct
- **Authentication failed**: Verify SMTP_USER and SMTP_PASS
- **Port issues**: Try port 465 with `secure: true` for some providers
- **Gmail issues**: Make sure you're using an App Password, not your regular password

### Security Notes

- Never commit your `.env` file to version control
- Use App Passwords for Gmail instead of your main password
- Consider using environment variables in production
