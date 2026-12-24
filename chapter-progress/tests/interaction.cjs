const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"chapter-progress",run:async(page,downloadFile)=>{await page.locator('#done').fill('10');assert.equal(await page.locator('#summary').textContent(),'50% COMPLETE');assert.equal(await page.locator('#remaining').textContent(),'10 remaining');}};
