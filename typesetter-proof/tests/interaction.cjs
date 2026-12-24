const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"typesetter-proof",run:async(page,downloadFile)=>{await page.locator('#size').fill('24');await page.locator('#height').selectOption('2');assert.equal(await page.locator('#summary').textContent(),'24 PX · 2 LEADING');assert.equal(await page.locator('#proof').evaluate(x=>x.style.lineHeight),'2');}};
