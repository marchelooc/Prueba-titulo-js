const {test, spect, expect} = require('@playwright/test');

test ('Valida el titulo exacto', async ({ page }) => {
    // abre la pagina example
    await page.goto('https://example.com');
   await sleep(5000);
    // verificación del titulo
    await expect(page).toHaveTitle('Example Domain');
});

test ('Valida el titulo con regex (contiene palabra)', async ({ page }) => {
    // abre la pagina example
    await page.goto('https://example.com');
   
    // verificación del titulo
    await expect(page).toHaveTitle(/Example/);
});

function sleep (time) {
    return new Promise((resolve) => setTimeout(resolve, time));
}