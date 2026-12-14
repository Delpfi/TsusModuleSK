import {  test as setup } from '../fixtures';

// const authFile = '.auth/user.json'; 

setup('authenticate', async ({ page, loginPage }, testInfo) => {

  const dbNameSetup = testInfo.project.name.replace('setup_', '');
  const { login, password } = testInfo.project.metadata;
  
  // Файл сессии автоматически создастся с именем базы: '.auth/buh2_eks_proshkola.json'
  const authFile = `.auth/${dbNameSetup}.json`;

  // Меняем базу
  await loginPage.SwitchDB(testInfo.project.metadata.nameDb)

  // Авторизуемся
  await loginPage.Authorization(login, password);
  
  // Ждем когда появидться лого на главной странице(необходимо что бы записать правильные куки)
  await loginPage.logo.waitFor({ state: 'visible', timeout: 10000 });

  // Сохраняем состояние сессии в файл
  await page.context().storageState({ path: authFile });
});