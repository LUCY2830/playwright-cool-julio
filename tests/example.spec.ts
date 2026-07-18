import { test, expect } from '@playwright/test';

test('Pedir pizza', async ({ page }) => {
  await page.goto('https://omnipizza-frontend.onrender.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/OmniPizza/);
  await page.getByTestId('username-desktop').fill('standard_user');
  await page.getByTestId('password-desktop').fill('pizza123');
  await page.getByTestId('market-MX').click();
  await page.getByTestId('login-button-desktop').click();

  //await expect(page).toHaveTitle(/Catálogo/);
  await page.getByTestId('add-to-cart-p01-desktop').click();
  await page.getByTestId('confirm-add-to-cart').click();

  await page.getByTestId('add-to-cart-p04-desktop').click();
  await page.getByTestId('confirm-add-to-cart').click();

  await page.getByTestId('cart-checkout-btn').click();
  await expect(page.getByText('Completa tus detalles para disfrutar de la mejor experiencia de pizza.')).toBeVisible();

  await expect(page.getByText('DIRECCIÓN DE ENTREGA')).toBeVisible();
  await page.getByTestId('address-desktop').fill('Avenida principal num. 45');
  await page.getByTestId('colonia').fill('Tizayuca');
  await page.getByTestId('zip-code').fill('43823');
  
  await expect(page.getByText('INFORMACIÓN DE CONTACTO')).toBeVisible();
  await page.getByTestId('full-name-desktop').fill('Lucy Rivero');
  await page.getByTestId('phone-desktop').fill('5662727212');
  
  await expect(page.getByText('MÉTODO DE PAGO')).toBeVisible();
  await page.getByTestId('payment-cash').click();

  await expect(page.getByText('Subtotal')).toBeVisible();
  await expect(page.getByText('Impuesto (16%)')).toBeVisible();
  await expect(page.getByText('Costo de entrega')).toBeVisible();
  
  if (await page.getByTestId('order-total').isChecked()) {
    // Do something
  }

});