const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"paper-dimensions",run:async(page,downloadFile)=>{await page.locator('#width').fill('20');assert.equal(await page.locator('#area').textContent(),'360 square units');assert.equal(await page.locator('#summary').textContent(),'20 × 18');}};
