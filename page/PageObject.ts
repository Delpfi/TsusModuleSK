import { Page, Locator, expect } from '@playwright/test';

export class LocatorLoginPage {

  constructor(private readonly page: Page) {}

  get fieldLogin() {return this.page.locator('input[name="login"]').first();}
  get fieldPassword() {return this.page.locator('input[name="password"]').first();}
  get buttonSubmit() {return this.page.locator('.form-horizontal').getByText('Войти', { exact: true }).first();}
  get logo() {return this.page.locator('.bm-logo')}

  async Authorization(login: string, password: string) {
    await this.fieldLogin.fill(login);
    await this.fieldPassword.fill(password);
    await this.buttonSubmit.click();
  }

  async SwitchDB(db_name: string) {
    await this.page.goto(`/?set_db=${db_name}&_ac=1`);
  }
}


export class LocatorHomePage {

  constructor(private readonly page: Page) {}
  
  get modalContent() {return this.page.locator('.modal-content');}
  get buttinSuccess() {return this.page.locator('.btn-success');}
  get nameObject() {return this.page.locator('.object_header_container').getByText('тестовый объект', { exact: true });}
}

export class LocatorObjectPage {

  constructor(private readonly page: Page) {}

}


export class Method {

  constructor(private readonly page: Page) {}

  async ElementVisibly(locator: Locator) {
    // Элемент виден на странице
    await expect(locator).not.toBeHidden();
    await expect(locator).toBeVisible();
  }

  async ElementNotVisibly(locator: Locator) {
    // Элемент не виден на странице
    await expect(locator).toBeHidden();
    await expect(locator).not.toBeVisible();
  }

  async GoToObject(object: string) {
    // Переходим в нужный объект
    await this.page.goto(`/?object_id=${object}#info2-information`);
  }

  async dropdownMenuUl(action: string) {
    //Кликаем по пункту в dropdown menu ul
    await this.page.locator('ul.dropdown-menu.wo-dropdown.show').getByText(action, { exact: true }).click();
  }

    async dropdownMenuDiv(action: string) {
    //Кликаем по пункту в dropdown menu div
    await this.page.locator('div.dropdown-menu.wo-dropdown.show').getByText(action, { exact: true }).click();
  }

    async dropdownMenuUlShow(action: string) {
    //Кликаем по пункту в dropdown menu ul
    await this.page.locator('ul.dropdown-menu.show').getByText(action, { exact: true }).click();
  }
}

