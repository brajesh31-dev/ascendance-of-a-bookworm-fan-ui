const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"shop-stock",run:async(page,downloadFile)=>{assert.equal(await page.locator('#result').textContent(),"32 books");await page.locator('#sold').fill('20');assert.equal(await page.locator('#result').textContent(),"22 books");}};
