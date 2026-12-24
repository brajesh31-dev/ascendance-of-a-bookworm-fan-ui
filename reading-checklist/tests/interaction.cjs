const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"reading-checklist",run:async(page,downloadFile)=>{await page.getByLabel('Read chapter').check();assert.equal(await page.locator('#summary').textContent(),'1/4 DONE');await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0/4 DONE');}};
