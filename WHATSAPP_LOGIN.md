# WhatsApp sign-in

Copy .env.example to .env.local for development. Set the same variables in your deployment's secret manager. Restart Next.js after changing them.

- In Meta WhatsApp Manager, connect a business phone number and approve an authentication template with a copy-code button and a five-minute expiry. Set WHATSAPP_PHONE_NUMBER_ID to the sender ID, WHATSAPP_ACCESS_TOKEN to a server token with whatsapp_business_messaging permission, and WHATSAPP_OTP_TEMPLATE and WHATSAPP_TEMPLATE_LANGUAGE to the exact approved values. Check WHATSAPP_API_VERSION against the version enabled for your app.
- Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN from a dedicated Upstash Redis database with read and write access. Use separate databases for development and production.
- Generate AUTH_SECRET with the following command. Keep it stable across deployments. Changing it invalidates sessions and changes the pseudonymous account IDs used by booking previews.

    node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"

Serve production over HTTPS. Sign-in accepts Indian mobile numbers. A code is valid for five minutes and allows five guesses. Each number can request one message per minute and five per hour. The application caps all requests to 100 sends per hour. Review this cap for expected traffic and add per-client throttling at the deployment edge before launch.

Run node --test tests/whatsappAuth.test.js for the mocked server flow. For live validation, use a consenting test number on /login, check the message and copy-code button, enter the code, reload /profile and sign out. The session lasts 24 hours. Bookings and rewards remain browser previews. Any future account data endpoint must validate the server session independently.
For local testing, set WHATSAPP_DEMO=true in .env.development.local and run npm run dev. Enter any valid Indian mobile number and use 123456. No messages are sent. Test sessions live in memory and reset on server restart. Remove this flag or set it to false for real WhatsApp delivery. Production ignores this flag.
