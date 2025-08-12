const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox", // use "live" for production
  client_id: "AbICjvLZraKsVJEOShzqb0G9HiLajwx8W3cmQ-yy7KBwvbRku9iUj1jnwrwXalaK_2a4SuUQE0KsIKRS",
  client_secret: "EFtb1sFbmM2mW40lbxlllHVJRoGv1mih7uEns40fmTNYJQHHjUV16o18YIX8iiYpu-NOMFQtqx6wHwDV",
});

module.exports = paypal;
