const { test, expect } = require('@playwright/test');

// DIRECCION DEL SERVIDOR 
const URL_LOGIN = 'http://192.168.1.5:8080/HTML/index.html';

// TIEMPO MAXIMO POR PRUEBA: 120 SEGUNDOS PARA QUE NO FALLE POR LENTITUD
test.describe.configure({ timeout: 120000 });

// PAUSA DE 700 MS ENTRE ACCIONES PARA QUE SE ALCANCE A VER LA PRUEBA SIN DEMORAR DEMASIADO
test.use({
    launchOptions: {
        slowMo: 700
    }
});

// FUNCION PARA ENTRAR AL SISTEMA
async function entrar(page) {
    await page.goto(URL_LOGIN);
    await page.fill('#usuario', 'Admin1');
    await page.fill('#clave', 'Empresa1');
    await page.click('#btnIngresar');
}

// FUNCION PARA LLENAR EL FORMULARIO
async function llenarCliente(page, nombre, fecha, profesion, s1, s2, s3) {
    await page.fill('#nombre', nombre);
    await page.fill('#fecha', fecha);
    await page.fill('#profesion', profesion);
    await page.fill('#salario1', s1);
    await page.fill('#salario2', s2);
    await page.fill('#salario3', s3);
}

test('Debe ingresar con los datos correctos', async ({ page }) => {
    await entrar(page);
    await expect(page).toHaveURL(/principal\.html/);
    await expect(page.locator('#quienes')).toBeVisible();
});

test('No debe ingresar con datos incorrectos', async ({ page }) => {
    await page.goto(URL_LOGIN);
    await page.fill('#usuario', 'Admin1');
    await page.fill('#clave', 'clave_mala');
    await page.click('#btnIngresar');
    await expect(page.locator('#mensaje')).toHaveText('USUARIO O CONTRASEÑA INCORRECTOS');
});

test('No debe ingresar con campos vacios', async ({ page }) => {
    await page.goto(URL_LOGIN);
    await page.click('#btnIngresar');
    await expect(page.locator('#mensaje')).toHaveText('DEBE INGRESAR USUARIO Y CONTRASEÑA');
});

test('Debe aprobar el prestamo de Viviana', async ({ page }) => {
    await entrar(page);
    await page.click('#tabRegistro');
    await llenarCliente(page, 'Viviana', '2000-08-19', 'Ingeniera', '3500000', '3200000', '3100000');
    await page.click('#btnCalcular');
    await expect(page.locator('#resultado')).toContainText('PRESTAMO APROBADO');
});

test('Debe rechazar el prestamo de Jean Paul', async ({ page }) => {
    await entrar(page);
    await page.click('#tabRegistro');
    await llenarCliente(page, 'Jean Paul', '2000-07-18', 'Electricista', '1800000', '2000000', '2200000');
    await page.click('#btnCalcular');
    await expect(page.locator('#resultado')).toContainText('PRESTAMO RECHAZADO');
});

test('No debe aceptar salarios con letras o negativos', async ({ page }) => {
    await entrar(page);
    await page.click('#tabRegistro');
    await llenarCliente(page, 'Isabella', '1999-03-12', 'Contadora', '-3500000', '3200000', '3100000');
    await page.click('#btnCalcular');
    await expect(page.locator('#resultado')).toContainText('LOS SALARIOS SOLO DEBEN CONTENER NUMEROS');
});

test('No debe aceptar salarios menores a 50 pesos', async ({ page }) => {
    await entrar(page);
    await page.click('#tabRegistro');
    await llenarCliente(page, 'Isabella', '1999-03-12', 'Contadora', '49', '3200000', '3100000');
    await page.click('#btnCalcular');
    await expect(page.locator('#resultado')).toContainText('LOS SALARIOS NO PUEDEN SER MENORES A $50');
});

test('No debe guardar un nombre con numeros o simbolos', async ({ page }) => {
    await entrar(page);
    await page.click('#tabRegistro');
    await llenarCliente(page, 'Juan123', '1998-11-02', 'Mesero', '3500000', '3200000', '3100000');
    await page.click('#btnCalcular');
    await page.click('#btnGuardar');
    await expect(page.locator('#resultado')).toContainText('EL NOMBRE SOLO PUEDE CONTENER LETRAS');
});

test('No debe guardar un cliente menor de 18 años', async ({ page }) => {
    await entrar(page);
    await page.click('#tabRegistro');
    await llenarCliente(page, 'Isabella', '2015-01-01', 'Estudiante', '3500000', '3200000', '3100000');
    await page.click('#btnCalcular');
    await page.click('#btnGuardar');
    await expect(page.locator('#resultado')).toContainText('EL CLIENTE DEBE SER MAYOR DE 18 AÑOS');
});

test('Debe guardar 3 clientes en la tabla', async ({ page }) => {
    await entrar(page);
    await page.click('#tabRegistro');

    await llenarCliente(page, 'Isabella', '1999-03-12', 'Contadora', '4000000', '3800000', '4200000');
    await page.click('#btnCalcular');
    await page.click('#btnGuardar');

    await llenarCliente(page, 'Juan', '1998-11-02', 'Mesero', '1500000', '1600000', '1400000');
    await page.click('#btnCalcular');
    await page.click('#btnGuardar');

    await llenarCliente(page, 'Estefany', '2001-05-27', 'Diseñadora', '3300000', '3000000', '3600000');
    await page.click('#btnCalcular');
    await page.click('#btnGuardar');

    await expect(page.locator('#tabla tr')).toHaveCount(3);
    await expect(page.locator('#tabla tr').nth(0)).toContainText('Isabella');
    await expect(page.locator('#tabla tr').nth(1)).toContainText('RECHAZADO');
});

test('Debe volver al login al cerrar sesion', async ({ page }) => {
    await entrar(page);
    await page.click('#tabCerrar');
    await expect(page).toHaveURL(/index\.html/);
});