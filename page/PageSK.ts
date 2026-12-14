import { Page, Locator, expect } from '@playwright/test';

export class LocatorSK {

  constructor(private readonly page: Page) {}

  get modulSK() {return this.page.getByRole('link', { name: 'Стройконтроль' });}
  get button() {return this.page.getByRole('link', { name: 'Начать проверку' });}
  get neOprel() {return this.page.locator('div').filter({ hasText: /^Не определен$/ }).nth(1);}
  get iconChangeBtn() { return this.page.locator('.ce_change_icon'); }
  get selectedOptionInSecondComboBox() { return this.page.getByRole('combobox').last(); }
  get saveIcon() { return this.page.locator('.ce_save_icon'); }


  // get actionsButton() { return this.page.getByText('Действия'); }
  get actionsButton() { return this.page.locator('.card_ext_view_info_add_actions').getByText('Действия'); }
  get dobavitNedostatokLink() { return this.page.getByRole('link', { name: 'Добавить типовой недостаток' }); }
  // get lirotsyascheStroitelstvaCell() { return this.page.getByRole('cell', { name: 'Лицом, осуществляющим строительство, строительный контроль не проводится' }); }
  get lirotsyascheStroitelstvaCell() { return this.page.locator('.modal-content .item').first(); }

  get sozdatLink() { return this.page.getByRole('link', { name: 'Создать' }); }

  get zavershLink() { return this.page.getByRole('link', { name: 'Завершить' }); }
  get zavershenaSpan() { return this.page.locator('span').filter({ hasText: /^Завершена$/ }); }


get informatsiyaLink() { return this.page.locator('#compound_page_tabs_icons').getByRole('link', { name: 'Информация' }); }
get prvyjBtn() { return this.page.locator('.btn.btn-default'); }
get voprosyLink() { return this.page.getByRole('link', { name: 'Вопросы' }); }
get dPrivatButton() { return this.page.getByRole('link', { name: 'Добавить' }); }
get formDataTypeView() { return this.page.locator('iframe').contentFrame().locator('#formData_type_view'); }
get testLink() { return this.page.getByRole('link', { name: 'тест', description: 'тест' }); }


get formDataQuestionTextarea() { return this.page.locator('iframe').contentFrame().locator('textarea[name="formData[question]"]'); }
get formDataReasonsTextarea() { return this.page.locator('iframe').contentFrame().locator('textarea[name="formData[reasons]"]'); }
get formDataExecutiveAgencyBtn() { return this.page.locator('iframe').contentFrame().locator('#formData_executive_agency_btn'); }

get orgName() { return this.page.getByRole('link', { name: 'ООО Тестовое юрлицо' }); }
get chooseBtn() { return this.page.getByRole('link', { name: 'Выбрать' }); }
get saveBtn() { return this.page.locator('iframe').contentFrame().locator('#formData_responsive_btn'); }

get formDataAnswerTextarea() {return this.page.locator('iframe').contentFrame().locator('textarea[name="formData[answer]"]');}

get dateOfBirthInput() { return this.page.locator('iframe').contentFrame().getByRole('textbox', { name: 'дд.мм.гггг' }); }
get nineteenLink() { return this.page.locator('iframe').contentFrame().getByRole('link', { name: '19' }); }

get checkBox() { return this.page.locator('iframe').contentFrame().getByRole('checkbox'); }
get createLink() { return this.page.getByRole('link', { name: 'Создать' }); }
get dateText() { return this.page.getByText('19.11.2026').nth(1); }



get analyticsLink() { return this.page.getByRole('link', { name: 'Аналитика' }); }
get analyticsItemContainer() { return this.page.locator('.pir-analitic-item-container'); }
get analyticsContainerDiv2() { return this.page.locator('.pir-analitic-container > div:nth-child(2)'); }
get analyticsContainerDiv3() { return this.page.locator('.pir-analitic-container > div:nth-child(3)'); }
get analyticsContainerDiv4() { return this.page.locator('.pir-analitic-container > div:nth-child(4)'); }
get analyticsContainerDiv5() { return this.page.locator('.pir-analitic-container > div:nth-child(5)'); }
get analyticsContainerDiv6() { return this.page.locator('.pir-analitic-container > div:nth-child(6)'); }


get defectsLink() { return this.page.getByRole('link', { name: 'Недостатки', exact: true }); }
get linkedLibs48() { return this.page.locator('[data-tab="linked_libs_48"] .item'); }
get instructionsLink() { return this.page.getByRole('link', { name: 'Предписания', exact: true }); }
get linkedLibs50() { return this.page.locator('[data-tab="linked_libs_50"] .item'); }
get inspectionActLink() { return this.page.getByRole('link', { name: 'Акт проверки' }); }
get linkedLibs49() { return this.page.locator('[data-tab="linked_libs_49"] .item'); }
get linkedLibs101() { return this.page.locator('[data-tab="linked_libs_101"] .item'); }

get actsOfCorrectionLink() { return this.page.getByRole('link', { name: 'Акты устранения недостатков', exact: true }); }
get actionsLink() { return this.page.getByText('Действия'); }
get addCorrectionLink() { return this.page.getByRole('link', { name: 'Добавить акт устранения' }); }
get formDataPreceptIdBtn() { return this.page.locator('iframe').contentFrame().locator('#formData_precept_id_btn'); }
get activeCorrectionLink() { return this.page.getByRole('link', { name: 'Активно' }); }
get formDataNoticesBtn() { return this.page.locator('iframe').contentFrame().locator('#formData_notices_btn'); }
get selectLink() { return this.page.getByRole('link', { name: 'Выбрать' }); }
get noticeDoneInput() { return this.page.locator('iframe').contentFrame().locator('.notice_done_text'); }

get firstDropdown() { return this.page.locator('td:nth-child(18) > .dropdown-global > .dropdown-toggle'); }
get infoLink() { return this.page.getByRole('link', { name: 'Информация' }).nth(2); }
get returnCorrectionLink() { return this.page.getByRole('link', { name: 'Вернуть на доработку' }); }
get inputField() { return this.page.getByRole('textbox'); }
get okButton() { return this.page.getByRole('button', { name: 'ОК' }); }
get deleteIcon48() { return this.page.locator('.card_ext_view_wrapper_sk_notices .card_ext_header_right .fa-times'); }
get actionsLink48() { return this.page.locator('.card_ext_view_wrapper_sk_notices').getByText('Действия'); }

get deleteIcon101() { return this.page.locator('.card_ext_view_wrapper_sk_elimination_acts .card_ext_header_right .fa-times'); }
get firstDropdownBtn() { return this.page.locator('td:nth-child(9) > .dropdown-global > .dropdown-toggle'); }
get updateLink() { return this.page.getByRole('link', { name: 'Актуализировать данные по устранению недостатков' }); }
get doneInput() { return this.page.locator('.notice_done_text'); }
get updateButton() { return this.page.getByRole('button', { name: 'Обновить' }); }

get compoundTab() { return this.page.locator('#compound_page_tab_sk [data-subtab="sk_checks"]'); }
get dropdownBtn() { return this.page.locator('#compound_page_tab_sk .rt_hdr_title .dropdown-toggle'); }
get titleNumberSk() { return this.page.locator('.card_ext_view_wrapper_sk_checks .card_ext_header_title'); }
get closAudit() { return this.page.locator('.card_ext_header_right .fa-times'); }
get elementsChecks() { return this.page.locator('#compound_page_tab_sk .item'); }
get acceptShort() { return this.page.getByRole('link', { name: 'Принять' }); }

get noticeChartRatingCategory() { return this.page.locator('#notice_chart_rating_notices_category'); }
get noticeChartRatingStatus() { return this.page.locator('#notice_chart_rating_notices_status'); }
get noticeChartRatingExecutors() { return this.page.locator('#notice_chart_rating_executors'); }
get noticeChartRatingAuthors() { return this.page.locator('#notice_chart_rating_authors'); }


get actionsLink2() { return this.page.getByText('Действия', { exact: true }); }

get actCheckLink() { return this.page.getByRole('link', { name: 'Акт проверки' }); }
get libDropdown() { return this.page.locator('div:nth-child(4) > .card-body > .linked_libs_list_container > .wo-scroll-wrapper > .wo-scroll > .table > .item > .rt_c.rt_field_actions > .dropdown-global > .dropdown-toggle'); }
get actCorrectionLink() { return this.page.getByRole('link', { name: 'Акты устранения недостатков', exact: true }); }
get infoDropdown() { return this.page.locator('td:nth-child(9) > .dropdown-global > .dropdown-toggle'); }
}