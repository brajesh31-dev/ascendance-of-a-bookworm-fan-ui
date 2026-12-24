const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"circulation-desk",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Borrow Garden Folio'}).click();assert.equal(await page.locator('#summary').textContent(),'1 BORROWED · 2 AVAILABLE');await page.getByRole('button',{name:'Return Garden Folio'}).click();assert.equal(await page.locator('#summary').textContent(),'0 BORROWED · 3 AVAILABLE');}};
