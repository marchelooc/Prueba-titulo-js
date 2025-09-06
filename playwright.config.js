// playwright configuraciones

/** @type {import('@playwright/test').PlaywrightTestConfig} */


/** 
//este es lo que uso el ing
const config = {
    use: {
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
    },
    projects:[
        { name: 'Chrome', use: {browserName: 'chromium', channel: 'chrome'}},
        { name: 'Edge', use: {browserName: 'chromium'}}
    ],
    testDir: 'tests',
    timeout: 3000,
    expect:{
        timeout:5000
    },};
*/

const config = {
  use: {
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'Chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome', // Usa el canal de Google Chrome
      },
    },
    {
      name: 'Edge',
      use: {
        browserName: 'chromium',
        channel: 'msedge', // Usa el canal de Microsoft Edge
      },
    },
  ],
};
module.exports = config; 