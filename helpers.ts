import ExcelJS from 'exceljs';
import path from 'path';

export interface CompanyData {
  name: string;
  ogrn: string;
  inn: string;
}

export async function getRandomCompanyFromExcel(fileName = 'rsmp_inn.xlsx'): Promise<CompanyData> {
  const fullPath = path.resolve(process.cwd(), fileName);
  const workbookReader = new ExcelJS.stream.xlsx.WorkbookReader(fullPath, {});

  const companies: CompanyData[] = [];

  for await (const worksheetReader of workbookReader) {
    let rowNumber = 0;

    for await (const row of worksheetReader) {
      rowNumber++;
      // Пропускаем первые 3 строки шапки
      if (rowNumber <= 3) continue;

      const name = String(row.getCell(2).text ?? '').trim(); // столбец B
      const ogrn = String(row.getCell(5).text ?? '').trim(); // столбец E
      const rawInn = String(row.getCell(6).text ?? '').trim(); // столбец F

      if (/^\d{9,10}$/.test(rawInn)) {
        companies.push({
          name,
          ogrn,
          inn: rawInn.padStart(10, '0'),
        });
      }

      // Собираем первые 1000 компаний и выходим, чтобы тест не ждал чтения всего гигантского файла
      if (companies.length >= 1000) {
        break;
      }
    }

    if (companies.length > 0) break;
  }

  if (companies.length === 0) {
    throw new Error(`Компании не найдены в файле ${fullPath}`);
  }

  return companies[Math.floor(Math.random() * companies.length)];
}
