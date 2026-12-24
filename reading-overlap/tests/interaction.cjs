const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"reading-overlap",run:async(page,downloadFile)=>{assert.equal(await page.locator('#summary').textContent(),'1 SHARED GENRES');await page.getByRole('button',{name:'Reader 2 Nature'}).click();assert.equal(await page.locator('#summary').textContent(),'2 SHARED GENRES');}};
