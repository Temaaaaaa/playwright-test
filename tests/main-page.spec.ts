import { test, expect } from '@playwright/test';

test.describe('Главная страница Playwright', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('отображает основные элементы шапки', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Docs', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'MCP', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'CLI', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'API', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Node.js' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'GitHub repository' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Discord server' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Switch between dark and light' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Search (Control+k)' })).toBeVisible();
  });

  test('проверяет текст элементов навигации', async ({ page }) => {
    const mainNav = page.getByLabel('Main', { exact: true });

    await expect(mainNav.getByRole('link', { name: 'Docs', exact: true })).toHaveText('Docs');
    await expect(mainNav.getByRole('link', { name: 'MCP', exact: true })).toHaveText('MCP');
    await expect(mainNav.getByRole('link', { name: 'CLI', exact: true })).toHaveText('CLI');
    await expect(mainNav.getByRole('link', { name: 'API', exact: true })).toHaveText('API');
  });

  test('проверяет ссылки в шапке', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toHaveAttribute('href', '/');
    await expect(page.getByRole('link', { name: 'Docs', exact: true })).toHaveAttribute('href', '/docs/intro');
    await expect(page.getByRole('link', { name: 'MCP', exact: true })).toHaveAttribute('href', '/mcp/introduction');
    await expect(page.getByRole('link', { name: 'CLI', exact: true })).toHaveAttribute('href', '/agent-cli/introduction');
    await expect(page.getByRole('link', { name: 'API', exact: true })).toHaveAttribute('href', '/docs/api/class-playwright');
    await expect(page.getByRole('link', { name: 'GitHub repository' })).toHaveAttribute('href', 'https://github.com/microsoft/playwright');
    await expect(page.getByRole('link', { name: 'Discord server' })).toHaveAttribute('href', 'https://aka.ms/playwright/discord');
  });

  test('отображает hero-секцию', async ({ page }) => {
    const heading = page.getByRole('heading', { name: /Playwright enables reliable/ });

    await expect(heading).toBeVisible();
    await expect(heading).toContainText('Playwright enables reliable web automation for testing, scripting, and AI agents.');
    await expect(page.getByText('One API to drive Chromium, Firefox, and WebKit')).toBeVisible();
  });

  test('проверяет кнопку Get started', async ({ page }) => {
    const getStartedLink = page.getByRole('link', { name: 'Get started' });

    await expect(getStartedLink).toBeVisible();
    await expect(getStartedLink).toHaveText('Get started');
    await expect(getStartedLink).toHaveAttribute('href', '/docs/intro');
  });

  test('проверяет переключение light/dark mode', async ({ page }) => {
    const html = page.locator('html');
    const themeButton = page.getByRole('button', { name: 'Switch between dark and light' });

    await themeButton.click();
    await expect(html).toHaveAttribute('data-theme-choice', 'light');

    await themeButton.click();
    await expect(html).toHaveAttribute('data-theme-choice', 'dark');
    await expect(html).toHaveAttribute('data-theme', 'dark');
  });
});
