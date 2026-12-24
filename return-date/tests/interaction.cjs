const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"return-date",run:async(page,downloadFile)=>{assert.equal(await page.locator('#due').textContent(),'2026-12-31');await page.locator('#days').fill('8');assert.equal(await page.locator('#due').textContent(),'2027-01-01');}};
