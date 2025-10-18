// open-trucklagbe.spec.js
// Prettier configuration Ctrl + Shift + P
describe('Truck Lagbe App E2E Testing', () => {
  it("Launch Truck Lagbe app", async () => {
    console.log("🚀 Launching Truck Lagbe app...");
    try {
      // Step 1: Wait briefly for UI elements to appear
      await driver.pause(3000);
      const langButton = await $('-android uiautomator:new UiSelector().text("En")');
      const allowButton = await $("id:com.android.permissioncontroller:id/permission_allow_button");
      const denyButton = await $("id:com.android.permissioncontroller:id/permission_deny_button");

      // Step 2: Check if user is already logged in
      const setLocationText = await $('-android uiautomator:new UiSelector().text("Set Location")');
      if (await setLocationText.isDisplayed()) {
        console.log("✅ User already logged in — skipping launch setup.");
        return;
      }

      // Step 3: Handle language selection or permission alerts
      console.log("🔍 Checking for language selection or permission popups...");

      if (await langButton.isDisplayed()) {
        console.log('🌐 Language selection detected → Clicking "En"...');
        await langButton.click();
      } else if (await allowButton.isDisplayed()) {
        console.log("🔔 Permission popup detected → Handling alerts...");
        await allowButton.click();
        await driver.pause(2000);

        if (await denyButton.isDisplayed()) {
          console.log("🚫 Denying location permission...");
          await denyButton.click();
        }

        if (await langButton.isDisplayed()) {
          console.log("🌐 Clicking language 'En' after alerts...");
          await langButton.click();
        }
      } else {
        console.log("✅ No initial popups or language screens detected.");
      }

      console.log("✅ App launch successful.");
    } catch (error) {
      console.error("❌ Error while launching app:", error.message);
      throw error;
    }
  });

  it("Sign In or Sign Up with Google", async () => {
    console.log("🔐 Starting Google Sign-In process...");

    try {
      // Step 1: Check if user is already logged in
      const setLocationText = await $('-android uiautomator:new UiSelector().text("Set Location")');
      if (await setLocationText.isDisplayed()) {
        console.log("✅ User is already logged in — skipping Google Sign-In.");
        return;
      }

      // Step 2: Tap “Continue with Google”
      const googleButton = await $('-android uiautomator:new UiSelector().text("Continue with Google")');
      await googleButton.waitForExist({ timeout: 10000 });
      console.log('✅ Found "Continue with Google" button → Clicking...');
      await googleButton.click();

      // Step 3: Wait for Google account list & choose first
      await driver.pause(3000);
      const accounts = await $$("id:com.google.android.gms:id/account_display_name");
      if (accounts.length > 0) {
        console.log(
          `👤 Found ${accounts.length} Google account(s) → Selecting first one...`
        );
        await accounts[0].click();
        await driver.pause(10000);
      } else {
        console.warn(
          "⚠️ No Google accounts found. Please ensure one is logged in on emulator."
        );
      }

      // Step 4: Handle possible permission alerts
      const denyButton = await $("id:com.android.permissioncontroller:id/permission_deny_and_dont_ask_again_button");
      if (await denyButton.isDisplayed()) {
        console.log("🚫 Permission popup detected → Denying...");
        await denyButton.click();
        await driver.pause(2000);
      }

      // Step 5: Confirm login success
      console.log('🕒 Waiting for "Set Location" text...');
      await setLocationText.waitForExist({ timeout: 5000 });

      if (await setLocationText.isDisplayed()) {
        console.log(
          "✅ Google Sign-In successful — 'Set Location' screen visible."
        );
      } else {
        throw new Error('❌ Login failed — "Set Location" not found.');
      }
    } catch (error) {
      console.error("🚨 Error during Google Sign-In:", error.message);
      throw error;
    }
  });

  // Provide Point A Destination & Point B Destination
  it("Select Pickup & Drop Locations", async () => {
    console.log("📍 Starting location selection flow...");

    try {
      // --- Step 1: Tap on “Load Location” ---
      const loadLocation = await $('-android uiautomator:new UiSelector().text("Load Location")');
      await loadLocation.waitForExist({ timeout: 10000 });
      // console.log("✅ Found 'Load Location' field → Clicking...");
      await loadLocation.click();
      await driver.pause(5000);

      // Step 2: Type "Mohakhali"
      console.log('⌨️ Typing "Mohakhali" into Load Location search box...');
      // await driver.pressKeyCode(7); // Optional wakeup (M)
      // await driver.execute("mobile: type", { text: "Mohakhali" });
      await driver.keys("Mohakhali");
      await driver.pause(5000);

      const mohakhali = await $('//android.widget.TextView[@text="MOHAKHALI DOHS"]');
      await mohakhali.waitForExist({ timeout: 5000 });
      console.log("📌 Selecting 'MOHAKHALI DOHS' as Pickup Location...");
      await mohakhali.click();

      // --- Step 3: Tap on “Unload Location” ---
      const unloadLocation = await $('-android uiautomator:new UiSelector().text("Unload Location")');
      await unloadLocation.waitForExist({ timeout: 5000 });
      // console.log("✅ Found 'Load Location' field → Clicking...");
      await unloadLocation.click();
      await driver.pause(5000);

      // Step 4: Type "Rangpur Sadar"
      console.log('⌨️ Typing "Rangpur Sadar" into Unload Location search box...');
      await driver.keys("Rangpur Sadar");
      await driver.pause(5000);

      const rangpur = await $('//android.widget.TextView[@text="Rangpur Sadar"]');
      await rangpur.waitForExist({ timeout: 5000 });
      console.log("📌 Selecting 'Rangpur Sadar' as Drop Location...");
      await rangpur.click();
      await driver.pause(5000);

    //   console.log("✅ Successfully selected Pickup and Drop locations.");
    } catch (error) {
      console.error("🚨 Error while selecting locations:", error.message);
      throw error;
    }
  });
  // Select the Vehicle Type
  it("Select the Vehicle Type", async () => {
    console.log("🚚 Starting vehicle selection flow...");
        
    try {
      // --- Step 1: Tap on "Vehicle Type" ---
      const truckType = await $('//android.widget.TextView[@text="7 Feet 1 Ton (Covered)"]');
      await truckType.waitForExist({ timeout: 10000 });
      await truckType.click();
      await driver.pause(3000);

      // --- Step 2: Tap on "Continue" ---
      const continueButton = await $('//android.widget.TextView[@text="Continue"]');
      await continueButton.waitForExist({ timeout: 5000 });
      await continueButton.click();
      await driver.pause(3000);

      // --- Step 3: Tap on "Continue2" ---
      const continueButton2 = await $('(//android.widget.TextView[@text="Continue"])[1]');
      await continueButton2.waitForExist({ timeout: 5000 });
      await continueButton2.click();
      await driver.pause(3000);
    } catch (error) {
      console.error("🚨 Error while selecting vehicle type:", error.message);
      throw error;
    }

  });
  // Select Product Type, Product Description & Confirm Order
  it("Select Product Type, Product Description & Confirm Order", async () => {
    console.log("📦 Starting product type selection & description flow...");
    
    try {
      // --- Step 1: Tap on "Product Type Select" ---
      const productTypeSelect = await $('//android.widget.TextView[@text="Select"]');
      await productTypeSelect.waitForExist({ timeout: 10000 });
      await productTypeSelect.click();
      await driver.pause(3000);

      // --- Step 2: Tap on "Product Type" ---
      const productType = await $('//android.widget.TextView[@text="Electrical Equipment / Electronic Device"]');
      await productType.waitForExist({ timeout: 5000 });
      await productType.click();
      await driver.pause(3000);

      // --- Step 3: Type "Product Description" ---
      const productDescription = await $('//android.widget.EditText[@text="Write in details"]');
      await productDescription.waitForExist({ timeout: 5000 });
      await productDescription.click();
      await driver.keys("Testing the App");
      // click on the product description title
      const productdescriptionTitle = await $('//android.widget.TextView[@text="Product Details(Optional)"]');
      await productdescriptionTitle.click();
      await driver.pause(5000);

      // --- Step 4: Tap on "Review" ---
      const reviewButton = await $('//android.widget.TextView[@text="Review"]');
      await reviewButton.waitForExist({ timeout: 20000 });
      await reviewButton.click();
      await driver.pause(5000);

      // --- Step 5: Tap on "Confirm" ---
      const confirmButton = await $('//android.widget.TextView[@text="Confirm"]');
      await confirmButton.waitForExist({ timeout: 20000 });
      await confirmButton.click();
      await driver.pause(5000);
      console.log("✅ Successfully selected product type, provided description & confirmed order.");
    } catch (error) {
      console.error(
        "🚨 Error while selecting product type, description & confirming order:",
        error.message
      );
      throw error;
    }

  });
  // Cancel The Test Order
  it("Cancel The Test Order", async () => {
    console.log("🚫 Starting cancellation flow...");
    
    try {
      // --- Step 1: Tap on "Got It" ---
      const gotitButton = await $('//android.widget.TextView[@text="Got It"]');
      await gotitButton.waitForExist({ timeout: 20000 });
      await gotitButton.click();
      await driver.pause(5000);

      // Scroll to End
      async function swipeUp() {
        await driver
          .action("pointer")
          .move({ duration: 0, x: 500, y: 1500 })
          .down({ button: 0 })
          .move({ duration: 500, x: 500, y: 200 })
          .up({ button: 0 })
          .perform();

        await driver.pause(3000);
        await driver.releaseActions(); // prevent touch lock
        await driver.pause(5000);
      }

      await swipeUp();

      
      // --- Step 2: Tap on "Cancel" ---
      const cancelButton = await $('//android.widget.TextView[@text="Cancel"]');
      await cancelButton.waitForExist({ timeout: 10000 });
      await cancelButton.click();
      await driver.pause(5000);


      // --- Step 3: Tap on "Yes" ---
      const yesButton = await $('//android.widget.TextView[@text="Yes"]');
      await yesButton.waitForExist({ timeout: 10000 });
      await yesButton.click();
      await driver.pause(3000);

      // --- Step 4: Tap on "Testing App" ---
      const testingApp = await $('//android.widget.TextView[@text="Testing the app"]');
      await testingApp.waitForExist({ timeout: 10000 });
      await testingApp.click();
      await driver.pause(3000);

      // --- Step 5: Tap on "Cancel Trip" ---
      const canceltripButton = await $('//android.widget.TextView[@text="Cancel Trip"]');
      await canceltripButton.waitForExist({ timeout: 10000 });
      await canceltripButton.click();
      await driver.pause(3000);
      console.log("✅ Successfully cancelled the order.");
    } catch (error) {
      console.error("🚨 Error while cancelling the order:", error.message);
      throw error;
    }
  });


  // Exit the App
  it('Exit the app', async () => {
    await driver.back();
    await driver.back();
    console.log('App closed');
  })
});
