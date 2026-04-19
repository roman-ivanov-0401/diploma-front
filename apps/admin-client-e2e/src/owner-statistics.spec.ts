import { test, expect } from '@playwright/test';

const GATEWAY = 'http://localhost:4000';
const MOCK_JWT = 'e2e-owner-token';

test.describe('owner statistics (mocked gateway)', () => {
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
				headers: { 'Set-Cookie': 'refresh=e2e-owner; Path=/; HttpOnly' },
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
					email: 'owner@test.local',
					fullname: 'Owner',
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

		await page.route(`${GATEWAY}/owner/statistics/orders*`, async (route) => {
			const url = route.request().url();
			if (url.includes('groupBy=month')) {
				await route.fulfill({
					status: 200,
					contentType: 'application/json',
					body: JSON.stringify({
						totalOrders: 3,
						series: [
							{ period: '2026-01', count: 1 },
							{ period: '2026-02', count: 2 },
						],
					}),
				});
				return;
			}
			if (url.includes('groupBy=status')) {
				await route.fulfill({
					status: 200,
					contentType: 'application/json',
					body: JSON.stringify({
						totalOrders: 3,
						byStatus: [
							{ status_id: 1, name: 'Новый', count: 2 },
							{ status_id: 2, name: 'Готово', count: 1 },
						],
					}),
				});
				return;
			}
			await route.fulfill({ status: 200, body: '{}' });
		});
	});

	test('statistics page shows totals', async ({ page }) => {
		await page.goto('/auth/login');
		await page.getByLabel('Почта').fill('owner@test.local');
		await page.getByLabel('Пароль').fill('x');
		await page.getByRole('button', { name: 'Войти' }).click();
		await page.goto('/owner-panel/statistics');
		await expect(page.getByText(/Всего заказов/)).toBeVisible({ timeout: 20000 });
		await expect(page.getByText(/Всего заказов.*3/)).toBeVisible({ timeout: 10000 });
	});
});
