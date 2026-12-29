const img = document.querySelector('img');
const ssid = document.querySelector('.ssid');
const password = document.querySelector('.password');
const button = document.querySelector('button');

qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];

// The WIFI: format needs these characters backslash-escaped.
const escapeWifi = (value) => value.replace(/[\\;,:"]/g, '\\$&');

function update() {
  const qr = qrcode(0, 'M');
  qr.addData(`WIFI:T:WPA;S:${escapeWifi(ssid.value)};P:${escapeWifi(password.value)};;`);
  qr.make();
  img.src = qr.createDataURL(8);
}

ssid.addEventListener('input', update);
password.addEventListener('input', update);
update();

button.addEventListener(
  'click',
  () => {
    window.print();
  },
);
