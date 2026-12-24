const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"genre-sorting",run:async(page,downloadFile)=>{await page.locator('#place').click();await page.locator('#check').click();assert.equal(await page.locator('#status').textContent(),'1/3 correctly filed');await page.locator('#shelf').selectOption('Tales');await page.locator('#place').click();await page.locator('#check').click();assert.equal(await page.locator('#status').textContent(),'0/3 correctly filed');}};
