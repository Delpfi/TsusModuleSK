import { test as base, expect  } from '@playwright/test';
import { LocatorLoginPage, LocatorHomePage, Method } from './page/PageObject';
import { LocatorSK } from './page/PageSK';


// Объявляем типы страниц, которые хотим использовать в тестах
type MyFixtures = {
  loginPage: LocatorLoginPage;
  homePage: LocatorHomePage;
  metod: Method;
  locatorSK: LocatorSK;
};

// Расширяем базовый тест Playwright
export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => { await use(new LocatorLoginPage(page)); },
  homePage: async ({ page }, use) => { await use(new LocatorHomePage(page)); },
  metod: async ({ page }, use) => { await use(new Method(page)); },
  locatorSK: async ({ page }, use) => { await use(new LocatorSK(page)); },
});

export { expect };