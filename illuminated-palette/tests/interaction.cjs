const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"illuminated-palette",run:async(page,downloadFile)=>{await page.locator('#rose').fill('#263d61');assert.equal(await page.locator('#summary').textContent(),'2 DISTINCT INKS');assert.equal(JSON.parse(await downloadFile('Export palette','illuminated-palette.json'))[1],'#263d61');}};
