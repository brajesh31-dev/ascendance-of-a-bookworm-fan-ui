const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"print-sheet-count",run:async(page,downloadFile)=>{assert.equal(await page.locator('#result').textContent(),"60 sheets");await page.locator('#pages').fill('25');assert.equal(await page.locator('#result').textContent(),"70 sheets");}};
