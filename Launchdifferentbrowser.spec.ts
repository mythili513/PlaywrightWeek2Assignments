import {chromium, test, webkit} from "@playwright/test"

test('Launch browser',async () => {

 let browser=await chromium.launch({headless:false,channel:"msedge"})

 let context=await browser.newContext()

 let page=await context.newPage()

 await page.goto('https://www.redbus.in/')
 
 console.log("Page title"+page.title())
 await page.waitForTimeout(3000)

 console.log("Page URL "+page.url())
  
})
async () => {

 let webkitbrowser=await webkit.launch({headless:false,channel:"Webkit"})

 let wbcontext=await webkitbrowser.newContext()

 let page=await wbcontext.newPage()

 await page.goto('https://www.flipkart.com/')
  //console.log("Page title"+page.title())
  const edgetitle= await page.title()
  console.log("Page title"+ edgetitle)

 await page.waitForTimeout(3000)


 console.log("Page URL "+page.url())
  
};