import { Page, TestInfo, test, expect } from '@playwright/test';

export class ToDoListFunc {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async openToDoListPage() {
    await this.page.goto('https://abhigyank.github.io/To-Do-List/');
    await this.page.waitForTimeout(1000);
  }

  async addItem(item: string) {
    await this.page.fill('//input[@id="new-task"]', item);
    await this.page.click('//button/i[text()="add"]');
  }

  async clickMenu(menu: string) {
    await this.page.locator(`//a[text()="${menu}"]`).isVisible();
    await this.page.locator(`//a[text()="${menu}"]`).click();
  }

  async selectTask(task: string) {
    await this.page.getByText(`${task}`).isVisible();
    await this.page.getByText(`${task}`).click();
    await this.page.locator(`//span[text()="${task}"]/..//i[text()='done']`).isVisible();
  }

  async deleteTask(task: string) {
    await this.page.locator(`//*[text()="${task}"]/../..//button[text()="Delete"]`).isVisible();
    await this.page.locator(`//*[text()="${task}"]/../..//button[text()="Delete"]`).click();
  }

  async capturePageScreenshot(testInfo: any, imgName: string) {
        await test.step(`Capture Page Screenshot`, async () => {
            await testInfo.attach(imgName, { body: await this.page.screenshot(), contentType: 'image/png' });
        });
    }
}