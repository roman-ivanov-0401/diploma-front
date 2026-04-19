import { test, expect } from '@playwright/test';

const GATEWAY = 'http://localhost:4000';
const MOCK_JWT = 'e2e-mod-token';

test.describe('moderator categories (mocked gateway)', () => {
	test.beforeEach(async ({ page }) => {
		await page.route(`${GATEWAY}/auth/login`, async (route) => {
			if (route.request().method() !== 'POST') {
				await route.continue();
				return;
			}
			await route.fulfill({
				status: 200,
				contentType: 'text/plain',
				body: MOCK_JWT,
				headers: { 'Set-Cookie': 'refresh=e2e; Path=/; HttpOnly' },
			});
		});

		await page.route(`${GATEWAY}/users/me`, async (route) => {
			const auth = route.request().headers()['authorization'] ?? '';
			if (!auth.includes(MOCK_JWT)) {
				await route.fulfill({ status: 401, body: '{}' });
				return;
			}
			await route.fulfill({
				status: 200,
				contentType: 'application/json',
				body: JSON.stringify({
					id: 1,
					email: 'mod@test.local',
					fullname: 'Moderator',
					avatar: null,
					cover: null,
					phone: null,
					created_at: new Date().toISOString(),
					deliveryPoints: [],
				}),
			});
		});

		await page.route(`${GATEWAY}/auth/refresh`, async (route) => {
			await route.fulfill({ status: 200, contentType: 'text/plain', body: MOCK_JWT });
		});

		await page.route('**/moderator/categories**', async (route) => {
			const method = route.request().method();
			if (method === 'GET') {
				await route.fulfill({
					status: 200,
					contentType: 'application/json',
					body: JSON.stringify({
						total: 1,
						records: [{ id: 10, name: 'Категория E2E', parent_category_id: null }],
					}),
				});
				return;
			}
			await route.fulfill({ status: 201, contentType: 'application/json', body: '{}' });
		});
	});

	test('categories table loads from gateway', async ({ page }) => {
		await page.goto('/auth/login');
		await page.getByLabel('Почта').fill('mod@test.local');
		await page.getByLabel('Пароль').fill('x');
		await page.getByRole('button', { name: 'Войти' }).click();
		await expect(page).toHaveURL(/\/moderator-panel\/devices/);
		await page.goto('/moderator-panel/categories');
		await expect(page.getByText('Категория E2E')).toBeVisible({ timeout: 15000 });
	});
});
