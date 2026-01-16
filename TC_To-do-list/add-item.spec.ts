import { test, expect } from '@playwright/test';
import { ToDoListFunc } from '../keywords/utility.keyword';

test('Verify Add Item', async ({ page }, TestInfo) => {
  const utl = new ToDoListFunc(page);

  await utl.openToDoListPage();
  await utl.clickMenu('Add Item');
  await utl.addItem('test add item 1');
  await utl.addItem('test add item 2');
  await utl.addItem('test add item 3');
  await utl.capturePageScreenshot(TestInfo, 'screenshot1')
});

test('Verify Add Item And Delete', async ({ page }, TestInfo) => {
  const utl = new ToDoListFunc(page);

  await utl.openToDoListPage();
  await utl.clickMenu('Add Item');
  await utl.addItem('test add item 1');
  await utl.addItem('test add item 2');
  await utl.addItem('test add item 3');
  await utl.capturePageScreenshot(TestInfo, 'screenshot1')
  await utl.deleteTask('test add item 1');
  await utl.deleteTask('test add item 2');
  await utl.deleteTask('test add item 3');
  await utl.capturePageScreenshot(TestInfo, 'screenshot2')
});

test('Verify Add Item Empty', async ({ page }, TestInfo) => {
  const utl = new ToDoListFunc(page);

  await utl.openToDoListPage();
  await utl.clickMenu('Add Item');
  await utl.addItem('');
  await utl.capturePageScreenshot(TestInfo, 'screenshot1')
});