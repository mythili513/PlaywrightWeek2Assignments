import {chromium, test, webkit} from "@playwright/test"

 test('launch browser using msedge browser ',async () => {

const browser1 =await chromium.launch({headless:false,channel:'msedge'}) //edge and chrome as built on top of chromium 
const context1=await browser1.newContext()
const page1=await context1.newPage()
await page1.goto('https://www.redbus.in/')
await page1.waitForTimeout(9000)
const pageTitle1=await page1.title()
console.log(pageTitle1);
const pageurl1=page1.url()
console.log(pageurl1);
await browser1.close();
 });

 //-------------
test('launch browser using webkit browser ',async () => {
 const browser =await webkit.launch({headless:false}) //edge and chrome as built on top of chromium 
 const context=await browser.newContext()
 const page=await context.newPage()
await page.goto('https://www.Flipkart.com/')
await page.waitForTimeout(9000)
const pageTitle=await page.title()
console.log(pageTitle);

//print the url of page
const pageurl=page.url()
 console.log(pageurl);
 await browser.close();
});

