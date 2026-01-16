import { test, expect } from '@playwright/test';
import { ToDoListFunc } from '../keywords/utility.keyword';

test('Verify Select To-Do Task', async ({ page }, TestInfo) => {
  const utl = new ToDoListFunc(page);

  await utl.openToDoListPage();
  await utl.clickMenu('Add Item');
  await utl.addItem('test To Do Task');
  await utl.clickMenu('To-Do Tasks');
  await utl.selectTask('test To Do Task')
  await utl.capturePageScreenshot(TestInfo, 'screenshot1')
});