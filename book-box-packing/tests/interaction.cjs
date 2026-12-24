const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"book-box-packing",run:async(page,downloadFile)=>{assert.equal(await page.locator('#summary').textContent(),'3 BOXES');await page.locator('#capacity').fill('7');assert.equal(await page.locator('#summary').textContent(),'2 BOXES');assert.equal(await page.locator('#last').textContent(),'Last box: 7 books');}};
