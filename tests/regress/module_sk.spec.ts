import { test, expect } from '../../fixtures';


test.beforeEach(async ({ page, metod, homePage, locatorSK }, testInfo) => {
    await page.goto('/');
    const objectId = testInfo.project.metadata.objectId;

    // Заходим в тестовый объект
    await metod.GoToObject(objectId);
    await expect(homePage.nameObject).toBeVisible();

    // Переходим в модуль Стройконтроль
    await locatorSK.modulSK.click();
});


test('Проведение проверки', { tag: '@ssr' }, async ({ locatorSK, page, metod }, testInfo) => {

    await test.step('1. Создание проверки и недостатка', async () => {

        await locatorSK.button.click();
        await locatorSK.neOprel.click();
        await locatorSK.iconChangeBtn.click();
        await locatorSK.selectedOptionInSecondComboBox.selectOption('1');
        await locatorSK.saveIcon.click();
        await locatorSK.actionsButton.click();
        await locatorSK.dobavitNedostatokLink.click();
        await locatorSK.lirotsyascheStroitelstvaCell.click();
        await locatorSK.sozdatLink.click();
        page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.accept().catch(() => {});
        });
        await locatorSK.zavershLink.click();
        await expect(locatorSK.zavershenaSpan).toBeVisible();
    });

    await test.step('2. Проверяем элементы на вкладках "Предписания", "Акты проверки", "Недостатки"', async () => {

        await locatorSK.defectsLink.click();
        await expect(locatorSK.linkedLibs48.getByTitle('Активно')).toBeVisible();
        await locatorSK.instructionsLink.click();
        await expect(locatorSK.linkedLibs50.getByTitle('Активно')).toBeVisible();
        await locatorSK.inspectionActLink.click();
        await expect(locatorSK.linkedLibs49.getByTitle('Активно')).toBeVisible();
    });

    await test.step('3. Создание акта проверки', async () => {

        await locatorSK.actsOfCorrectionLink.click();
        await locatorSK.actionsLink2.click();
        await locatorSK.addCorrectionLink.click();
        await locatorSK.formDataPreceptIdBtn.click();
        await locatorSK.activeCorrectionLink.click();
        await locatorSK.formDataNoticesBtn.click();
        await locatorSK.activeCorrectionLink.click();
        await locatorSK.selectLink.click();
        await locatorSK.noticeDoneInput.fill('test');
        await locatorSK.createLink.click();
        await locatorSK.defectsLink.click();
        await expect(locatorSK.linkedLibs48.getByTitle('Требуется проверка')).toBeVisible();
    });

    await test.step('4. Возвращаем недостаток на доработку', async () => {

        await locatorSK.firstDropdown.click();
        await locatorSK.infoLink.click();
        await locatorSK.actionsLink48.click();
        await locatorSK.returnCorrectionLink.click();
        await locatorSK.inputField.fill('test');
        await locatorSK.okButton.click();
        await locatorSK.deleteIcon48.click();
        await locatorSK.actsOfCorrectionLink.click();
    });

    await test.step('5. Актулизируем данные по недостатку', async () => {

        await locatorSK.actsOfCorrectionLink.click();
        await locatorSK.firstDropdownBtn.click();
        await locatorSK.infoLink.click();
        await locatorSK.updateLink.click();
        await locatorSK.doneInput.fill('test2');
        await locatorSK.updateButton.click();
        await locatorSK.deleteIcon101.click();
    });

    await test.step('6. Закрываем недостаток', async () => {

        await locatorSK.defectsLink.click();
        await locatorSK.firstDropdown.click();
        await locatorSK.infoLink.click();
        await locatorSK.actionsLink48.click();
        await locatorSK.acceptShort.click();
        await locatorSK.deleteIcon48.click();
    });


    await test.step('7. Проверяем статусы всех закрывающих документов', async () => {

        //Получаем нормер проверки
        const titleText = await locatorSK.titleNumberSk.innerText();
        await locatorSK.closAudit.click();

        //Открываем проверку по полученному номеру
        await locatorSK.compoundTab.click();
        await locatorSK.dropdownBtn.click();
        metod.dropdownMenuDiv(titleText);
        await locatorSK.elementsChecks.getByText(titleText).click();

        //Проверяем статусы у инспекционных документов
        await locatorSK.defectsLink.click();
        await expect(locatorSK.linkedLibs48.getByTitle('Закрыто')).toBeVisible();
        await locatorSK.instructionsLink.click();
        await expect(locatorSK.linkedLibs50.getByTitle('Закрыто')).toBeVisible();
        await locatorSK.inspectionActLink.click();
        await expect(locatorSK.linkedLibs49.getByTitle('Закрыто')).toBeVisible();
        await locatorSK.actsOfCorrectionLink.click();
        await expect(page.locator(`[data-tab="linked_libs_${testInfo.project.metadata.actElimination}"] .item`).getByTitle('Закрыт')).toBeVisible();
    });
});


test('Проверка виджетов в аналитике', async ({ locatorSK }) => {

    await locatorSK.analyticsLink.click();
    await expect(locatorSK.noticeChartRatingCategory).toBeVisible();
    await expect(locatorSK.noticeChartRatingStatus).toBeVisible();
    await expect(locatorSK.noticeChartRatingExecutors).toBeVisible();
    await expect(locatorSK.noticeChartRatingAuthors).toBeVisible();
});