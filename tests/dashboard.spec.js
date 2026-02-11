import { test, expect } from '@playwright/test'

// Set these in your environment before running:
//   THARWAH_EMAIL=you@example.com
//   THARWAH_PASSWORD=yourPassword
const EMAIL = process.env.THARWAH_EMAIL
const PASSWORD = process.env.THARWAH_PASSWORD

test.describe('Tharwah dashboard - authenticated flows', () => {
  test.beforeEach(async ({ page }) => {
    if (!EMAIL || !PASSWORD) {
      test.skip(true, 'THARWAH_EMAIL and THARWAH_PASSWORD env vars are required')
    }

    await page.goto('/auth/login')

    // Basic login form assertions (selectors may need slight tweaking)
    const emailField =
      (await page.getByPlaceholder(/email/i).first().elementHandle()) ??
      (await page.getByRole('textbox', { name: /email/i }).elementHandle())
    const passwordField =
      (await page.getByPlaceholder(/password/i).first().elementHandle()) ??
      (await page.getByRole('textbox', { name: /password/i }).elementHandle())

    expect(emailField).not.toBeNull()
    expect(passwordField).not.toBeNull()

    await page.getByPlaceholder(/email/i).fill(EMAIL)
    await page.getByPlaceholder(/password/i).fill(PASSWORD)

    await page.getByRole('button', { name: /login|sign in|submit/i }).click()

    // Wait until we land on any dashboard-like URL
    await page.waitForURL('**/dashboard**', { timeout: 20_000 })
    await expect(page).toHaveURL(/dashboard/i)
  })

  test('shows main dashboard widgets', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: /dashboard|overview/i }).first()
    ).toBeVisible()

    // Check for at least one stats/summary widget by common patterns
    const possibleWidgetTexts = [/waste/i, /collection/i, /today/i, /summary/i]
    const anyWidgetVisible = await Promise.any(
      possibleWidgetTexts.map(async (re) => {
        try {
          await page.getByText(re, { exact: false }).first().waitFor({ timeout: 3000 })
          return true
        } catch {
          return false
        }
      })
    ).catch(() => false)

    expect(anyWidgetVisible).toBeTruthy()
  })

  test('can navigate to at least one secondary module', async ({ page }) => {
    // Try common sidebar items; adjust text to match your real labels
    const candidates = [
      /waste requests/i,
      /collections/i,
      /customers/i,
      /users/i,
      /settings/i,
    ]

    let clicked = false
    for (const label of candidates) {
      const link = page.getByRole('link', { name: label }).first()
      if (await link.isVisible().catch(() => false)) {
        await link.click()
        clicked = true
        break
      }
    }

    expect(clicked).toBeTruthy()

    // After navigation, ensure some content area rendered
    await expect(
      page.locator('main, [data-testid="content"], [role="main"]').first()
    ).toBeVisible()
  })

  test('profile / account menu opens', async ({ page }) => {
    // Try to open a top-right profile/avatar menu by common selectors
    const profileCandidates = [
      page.getByRole('button', { name: /profile|account|user/i }),
      page.getByRole('button', { name: /settings/i }),
      page.locator('button[aria-label*="profile" i]'),
      page.locator('button[aria-label*="account" i]'),
    ]

    let opened = false
    for (const trigger of profileCandidates) {
      if (await trigger.isVisible().catch(() => false)) {
        await trigger.click()
        opened = true
        break
      }
    }

    expect(opened).toBeTruthy()

    // Look for some menu/popover content
    await expect(
      page.getByRole('menu').first().or(page.getByText(/logout|sign out/i).first())
    ).toBeVisible()
  })
})

