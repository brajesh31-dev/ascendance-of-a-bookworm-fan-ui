const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"reading-room-seats",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Seat 2',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1 CHOSEN');assert.equal(await page.getByRole('button',{name:'Seat 3',exact:true}).isDisabled(),true);await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0 CHOSEN');}};
