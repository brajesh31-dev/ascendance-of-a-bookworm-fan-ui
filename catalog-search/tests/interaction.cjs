const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"catalog-search",run:async(page,downloadFile)=>{await page.locator('#genre').selectOption('Nature');assert.equal(await page.locator('#summary').textContent(),'2 BOOKS');await page.locator('#search').fill('Cloud');assert.equal(await page.locator('#summary').textContent(),'1 BOOKS');}};
