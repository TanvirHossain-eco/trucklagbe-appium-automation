const path = require ('path');
const {config} = require ('./wdio.shared.conf');
const { version } = require('os');

// ====================
// Add port here
// ====================
config.port = 4724; // Change it when you will run on BrowserStack

// ====================
// Add spec files here
// ====================
config.specs = [
    // ToDo: define location for spec files here
    // './test/specs/**/*.js',
    // './test/specs/android/trucklagbe.spec.js',
    // './test/specs/android/trucklagbhetrip.spec.js',
    '../test/specs/android/trucklagbe.e2e.spec.js',
];
// =====================
// Add capabilities here
// =====================
config.capabilities = [
    
    {
        // capabilities for local Appium web tests on an Android Emulator
        'appium:platformName': 'Android',
        'appium:platformVersion': '15.0',
        'appium:deviceName': 'Pixel 4',
        'appium:automationName': 'UIAutomator2',
        // "appium:app": path.join(process.cwd(), "app/android/Truck_Lagbe.apk"),
        "appium:appPackage": "tg.truckuser",
        "appium:appActivity": "tg.truckuser.ui.splash.SplashActivity",
        "appium:autoGrantPermissions": true,
        "appium:noReset": true, // don't reinstall app each time.
        // "appium:newCommandTimeout": 300,
        // "appium:adbExecTimeout": 120000,
        // "appium:newCommandTimeout": 3600,
        // "appium:skipProcessKill": true
               
    },  
];
// Test runner services
// Services take over a specific job you don't want to take care of. They enhance
// your test setup with almost no effort. Unlike plugins, they don't add new
// commands. Instead, they hook themselves up into the test process.
config.services= ['appium'],


// config.services= [['appium', {
//     args:{
//         // address: 'localhost',
//         // port: 4723,
//         relaxedSecurity: true
//     },
//     // logPath: './'
// }]];

exports.config = config;