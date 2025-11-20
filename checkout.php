<?php
require 'vendor/autoload.php'; // Asegúrate de tener Stripe PHP instalado

\Stripe\Stripe::setApiKey('sk_test_TU_CLAVE_SECRETA');

header('Content-Type: application/json');

$YOUR_DOMAIN = 'https://tupagina.com';

$checkout_session = \Stripe\Checkout\Session::create([
  'line_items' => [[
    'price_data' => [
      'currency' => 'mxn',
      'product_data' => [
        'name' => 'Carrito PCBUILD',
      ],
      'unit_amount' => 10000, // precio en centavos (100.00 MXN)
    ],
    'quantity' => 1,
  ]],
  'mode' => 'payment',
  'success_url' => $YOUR_DOMAIN . '/success.html',
  'cancel_url' => $YOUR_DOMAIN . '/cancel.html',
]);

echo json_encode(['id' => $checkout_session->id]);
