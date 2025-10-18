🚚 Truck Lagbe – Appium Automation Project

This repository contains the end-to-end (E2E) mobile automation test suite for the Truck Lagbe Android application.
The framework is built using WebdriverIO (WDIO), Appium, and JavaScript, following the Page Object Model (POM) design pattern for scalability and maintainability.

🧱 Project Overview

Framework: WebdriverIO + Appium
Language: JavaScript (Node.js)
Design Pattern: Page Object Model (POM)
Test Runner: WDIO Test Runner
Reporting: Allure Report
Platform: Android

The main goal is to ensure robust, maintainable, and reliable automation of core user journeys such as app launch, Google Sign-In, Pickup & Drop Order from Mohakhali DOHS - Rangpur Sadar, and order cancellation.

🧩 Prerequisites

Before running the tests, make sure the following dependencies are installed and configured:

Tool / Dependency	        Description
IDE:                        Visual Studio
Node.js (v18 or above):	    Required for running WDIO & dependencies
Java JDK (v8 or V11):       Required for Appium & Android SDK
Android Studio:	            For Android SDK, AVD Emulator, and platform tools
Appium (Latest):            Mobile automation server
Appium Inspector:	        For inspecting UI elements
Allure Command-Line:	    For generating and viewing test reports
ADB (Android Debug Bridge): For connecting emulator/device
Git:                        For cloning the repository

Setup Instructions (Locally):

Clone the Repository: git clone https://github.com/TanvirHossain-eco/trucklagbe-appium-automation.git 
		              cd trucklagbe-appium-automation
or

Download the zip file from git URL. 
Extract it, open the folder with Visual Studio IDE and follow the next steps accordingly.

Install Dependencies: npm install

Configure Appium & Environment: 
Make sure Appium server is installed globally: npm install -g Appium
Checking Appium Drivers                      : appium driver list 
Installing uiautomator2                      : appium driver install uiautomator2

After installing Android Studio, ensure Android SDK path is set in your environment variables:
For Windows: Search Environment Variables > Advanced > Environment Variables 
Select New > Variable name: ANDROID_HOME & Variable value: C:\Users\<username>\AppData\Local\Android\Sdk > Save
Select Path > Edit > New > %ANDROID_HOME%\platform-tools & %ANDROID_HOME%\tools

After successful installation of SDK Manager & Adding 1 or 2 Emulators from Virtual Device Manager from Android Studio 
From IDE terminal check Start your emulator or connect a real Android device: adb devices (Bash Command)

Verify Appium is running: appium --port <Port Number> like 4723 or 4724 (any)
Caution: During Running all tests & Appium Inspector must run from terminal appium --port <Your Set Port Number>
Find the specific Port Number at Config folder > wdio.android.conf.js / wdio.shared.conf.js

Run all tests locally: npx wdio config/wdio.android.conf.js

Run a specific test file: npx wdio ./test/specs/android/trucklagbe.spec.js

📊 Allure Test Reporting

Generate the Allure Report: npx allure generate allure-results; npx allure open

Once opened, the report will display:

✅ Passed and ❌ Failed test cases
⏱  Test execution time
📱 Device & environment info
🧩 Test steps and Failed steps screenshots

🧩 Observations:

This framework includes robust error handling to make tests more resilient against:
Minor UI changes (e.g., dynamic element IDs on the Bidding Ongoing page during Scrolling Upwards & unexpected popups during app launch before signup)
Network latency issues, managed through strategic waits and retry logic
App launch inconsistencies, handled via conditional checks and fallback steps
However, after running the same test repeatedly for an extended period, occasional flakiness may occur — the app can become unresponsive, requiring a manual ADB emulator reset to restore normal operation.

Appium Test Videos:

URL 1: https://drive.google.com/file/d/1Xlt0TOTvDx0TcmEompWtW1JjGTivY5qx/view?usp=sharing

URL 2: https://drive.google.com/file/d/1hoNU_X-bDAmEHA_8cDGkKKvLk8LCQiB5/view?usp=sharing 


🏁 Conclusion:

The Truck Lagbe Appium Automation Framework demonstrates a solid foundation for reliable, maintainable, and scalable mobile automation testing.
Built with a structured Page Object Model (POM) architecture, it effectively handles dynamic UI behaviors, network delays, and app launch inconsistencies — ensuring greater test resilience and stability.

While occasional emulator flakiness may occur during extended test runs (a common trait in mobile environments), the framework’s modular design, error handling mechanisms, and detailed Allure Reporting make analysis and debugging efficient.

With its current structure and coding standards, this framework can be seamlessly extended to support Appium iOS app testing and BrowserStack Integration as well — enabling true cross-platform automation for both Android and iOS under a unified test suite.