const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"shelf-space",run:async(page,downloadFile)=>{await page.locator('#usedwidth').fill('60');assert.equal(await page.locator('#remaining').textContent(),'20 cm');assert.equal(await page.locator('#summary').textContent(),'75% OCCUPIED');}};
