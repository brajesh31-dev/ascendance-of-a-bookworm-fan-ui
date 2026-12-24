const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"reservation-queue",run:async(page,downloadFile)=>{await page.locator('#join').click();assert.equal(await page.locator('#summary').textContent(),'3 WAITING');await page.locator('#serve').click();assert.match(await page.locator('#queue .card').first().textContent(),/Reader B/);}};
