class LaunchPage {
  // Locators
  get langButton() {
    return $('-android uiautomator:new UiSelector().text("En")');
  }

  get allowButton() {
    return $('id:com.android.permissioncontroller:id/permission_allow_button');
  }

  get denyButton() {
    return $('id:com.android.permissioncontroller:id/permission_deny_button');
  }

  get homeIcon() {
    return $('//android.widget.TextView[@text="Home"]');
  }

  // Launch app
  async launchTruckLagbeApp() {
    console.log("🚀 Launching Truck Lagbe app...");
    try {
      // Step 1: Wait briefly for UI elements to appear
      await driver.pause(3000);
      const langButton = this.langButton;
      const allowButton = this.allowButton;
      const denyButton = this.denyButton;

      // Step 2: Check if user is already logged in
      const homeIcon = this.homeIcon;
      if (await homeIcon.isDisplayed()) {
        console.log("✅ User already logged in — skipping launch setup.");
        return;
      }

      // Step 3: Handle language selection or permission alerts
      console.log("🔍 Checking for language selection or permission popups...");

      if (await langButton.isDisplayed()) {
        console.log('🌐 Language selection detected → Clicking "En"...');
        await langButton.click();
        await driver.pause(5000);

      } else if (await allowButton.isDisplayed()) {
        console.log("🔔 Permission popup detected → Handling alerts...");
        await allowButton.click();
        await driver.pause(5000);

        if (await denyButton.isDisplayed()) {
          console.log("🚫 Denying location permission...");
          await denyButton.click();
          await driver.pause(5000);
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
  }
}

module.exports = new LaunchPage();
