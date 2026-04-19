import { test, expect } from '@playwright/test';

const GATEWAY = 'http://localhost:4000';

test.describe('public pages (mocked catalog API)', () => {
	test.beforeEach(async ({ page }) => {
		await page.route(`${GATEWAY}/gallery*`, async (route) => {
			if (route.request().method() !== 'GET') {
				await route.continue();
				return;
			}
			await route.fulfill({
				status: 200,
				contentType: 'application/json',
				body: JSON.stringify({
					total: 1,
					records: [{ id: 1, name: 'E2E работа', cover: '/mock3d1.webp', isInFavorite: false }],
				}),
			});
		});

		await page.route(`${GATEWAY}/catalog`, async (route) => {
			await route.fulfill({
				status: 200,
				contentType: 'application/json',
				body: JSON.stringify({
					total: 1,
					records: [{ id: 1, name: 'Услуга E2E', cover: '/service.jpg', price: 100, isInFavorite: false }],
				}),
			});
		});

		await page.route(`${GATEWAY}/category/tree`, async (route) => {
			await route.fulfill({
				status: 200,
				contentType: 'application/json',
				body: JSON.stringify([{ title: 'Корень', key: '1', children: [] }]),
			});
		});

		await page.route(`${GATEWAY}/cabinet`, async (route) => {
			await route.fulfill({
				status: 200,
				contentType: 'application/json',
				body: JSON.stringify({
					fullname: 'E2E',
					avatar: '',
					cover: '',
					email: 'e2e@t.local',
					phone: '',
					deliveryPoints: [],
					ordersHistory: [],
					favorites: { orders: [], services: [] },
				}),
			});
		});
	});

	test('gallery shows mocked work', async ({ page }) => {
		await page.goto('/gallery');
		await expect(page.getByText('E2E работа')).toBeVisible({ timeout: 15000 });
	});

	test('catalog loads tree and service', async ({ page }) => {
		await page.goto('/catalog');
		await expect(page.getByText('Корень')).toBeVisible({ timeout: 15000 });
		await expect(page.getByText('Услуга E2E')).toBeVisible();
	});

	test('cabinet shows profile email', async ({ page }) => {
		await page.goto('/cabinet');
		await expect(page.getByText('e2e@t.local')).toBeVisible({ timeout: 15000 });
	});
});
