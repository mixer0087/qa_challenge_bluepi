import { test, expect } from '@playwright/test';
import { ToDoListFunc } from '../keywords/utility.keyword';

test('Verify Complete To Do Task', async ({ page }, TestInfo) => {
  const utl = new ToDoListFunc(page);

  await utl.openToDoListPage();
  await utl.clickMenu('Add Item');
  await utl.addItem('test Completed');
  await utl.capturePageScreenshot(TestInfo, 'screenshot1')
  await utl.clickMenu('To-Do Tasks');
  await utl.selectTask('test Completed')
  await utl.capturePageScreenshot(TestInfo, 'screenshot2')
  await utl.clickMenu('Completed');
  await utl.deleteTask('test Completed');
  await utl.capturePageScreenshot(TestInfo, 'screenshot3')
});