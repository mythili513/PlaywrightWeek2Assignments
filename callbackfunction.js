let browser="chrome"

function checkBrowserVersion(callback) 
{ 
    setTimeout(() => {callback(browser)}, 2000);
}


function displayBrowser(browserName) 
{
  console.log(`Browser version: ${browserName}`);
}
checkBrowserVersion(displayBrowser);
