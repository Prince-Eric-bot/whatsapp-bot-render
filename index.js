const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    executablePath: '/usr/bin/google-chrome-stable',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  }
});

client.on('qr', qr => {
  console.log('QR RECEIVED');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('Client is ready!');
});

client.on('auth_failure', msg => {
  console.error('AUTH FAILURE:', msg);
});

client.on('disconnected', reason => {
  console.log('Client was logged out:', reason);
});

client.on('error', error => {
  console.error('ERROR:', error);
});

client.initialize();

