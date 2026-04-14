import { test, expect } from '@playwright/test';

const GATEWAY = 'http://localhost:4000';
const MOCK_JWT = 'e2e-admin-access-token';

const mockUser = {
	id: 2,
	email: 'admin-e2e@test.local',
	fullname: 'Admin E2E',
	avatar: null,
	cover: null,
	phone: null,
	created_at: new Date().toISOString(),
	deliveryPoints: [] as { id: number; address: string; isSelected: boolean; user_id: number }[],
};

async function installGatewayMocks(page: import('@playwright/test').Page) {
	await page.route(`${GATEWAY}/auth/login`, async (route) => {
		if (route.request().method() !== 'POST') {
			await route.continue();
			return;
		}
		await route.fulfill({
			status: 200,
			contentType: 'text/plain',
			body: MOCK_JWT,
			headers: {
				'Set-Cookie': 'refresh=e2e-admin-refresh; Path=/; HttpOnly; SameSite=Lax',
			},
		});
	});

	await page.route(`${GATEWAY}/users/me`, async (route) => {
		if (route.request().method() !== 'GET') {
			await route.continue();
			return;
		}
		const auth = route.request().headers()['authorization'] ?? '';
		if (!auth.includes(MOCK_JWT)) {
			await route.fulfill({ status: 401, body: '{}' });
			return;
		}
		await route.fulfill({
			status: 200,
			contentType: 'application/json',
			body: JSON.stringify(mockUser),
		});
	});

	await page.route(`${GATEWAY}/auth/refresh`, async (route) => {
		await route.fulfill({
			status: 200,
			contentType: 'text/plain',
			body: MOCK_JWT,
		});
	});
}

test.describe('admin auth (mocked gateway)', () => {
	test.beforeEach(async ({ page }) => {
		await installGatewayMocks(page);
	});

	test('login redirects to moderator panel and persists token', async ({ page }) => {
		await page.goto('/auth/login');
		await page.getByLabel('Почта').fill('admin-e2e@test.local');
		await page.getByLabel('Пароль').fill('secret-pass');
		await page.getByRole('button', { name: 'Войти' }).click();
		await expect(page).toHaveURL(/\/moderator-panel\/devices/);
		const raw = await page.evaluate(() => localStorage.getItem('admin-auth-store'));
		expect(raw).toBeTruthy();
		expect(raw).toContain(MOCK_JWT);
		const parsed = JSON.parse(raw as string) as { state?: { accessToken?: string } };
		expect(parsed.state?.accessToken).toBe(MOCK_JWT);
	});
});
