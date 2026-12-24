const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"bookmark-notes",run:async(page,downloadFile)=>{await page.locator('#save').click();await page.locator('#note').fill('Revised note');await page.locator('#save').click();assert.equal(await page.locator('#summary').textContent(),'1 NOTES');assert.deepEqual(JSON.parse(await downloadFile('Export notes','bookmark-notes.json')),[[12,'Revised note']]);}};
