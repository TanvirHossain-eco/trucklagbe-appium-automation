class CancelPage {
  // --- Custom swipe up gesture ---
  async swipeUp() {
    console.log("⬆️ Performing swipe up gesture...");
    await driver
      .action("pointer")
      .move({ duration: 0, x: 500, y: 1500 })
      .down({ button: 0 })
      .move({ duration: 500, x: 500, y: 200 })
      .up({ button: 0 })
      .perform();

    // Pause to ensure scroll is complete and UI stabilizes
    await driver.pause(3000);
    await driver.releaseActions(); // release to prevent pointer lock
    await driver.pause(5000);
  }

  // --- Main function to cancel the order ---
  async cancelOrder() {
    console.log("🚫 Starting cancellation flow...");

    try {
      // Step 1: Tap on "Got It"
      await this.gotItButton.waitForExist({ timeout: 20000 });
      await this.gotItButton.click();
      await driver.pause(5000);

      // Step 2: Scroll until cancel button appears
      await this.swipeUp();

      // After swipe, always re-fetch elements to ensure fresh references
      const cancelButton = await this.cancelButton;
      await cancelButton.waitForExist({ timeout: 10000 });
      await cancelButton.click();
      await driver.pause(5000);

      const yesButton = await this.yesButton;
      await yesButton.waitForExist({ timeout: 10000 });
      await yesButton.click();
      await driver.pause(3000);

      const testingApp = await this.testingApp;
      await testingApp.waitForExist({ timeout: 10000 });
      await testingApp.click();
      await driver.pause(3000);

      const cancelTripButton = await this.cancelTripButton;
      await cancelTripButton.waitForExist({ timeout: 10000 });
      await cancelTripButton.click();
      await driver.pause(3000);

      console.log("✅ Successfully cancelled the order.");
    } catch (error) {
      console.error("🚨 Error while cancelling the order:", error.message);
      throw error;
    }
  }

  // --- Define dynamic selectors (always fetch fresh) ---
  get gotItButton() {
    return $('//android.widget.TextView[@text="Got It"]');
  }

  get cancelButton() {
    return $('//android.widget.TextView[@text="Cancel"]');
  }

  get yesButton() {
    return $('//android.widget.TextView[@text="Yes"]');
  }

  get testingApp() {
    return $('//android.widget.TextView[@text="Testing the app"]');
  }

  get cancelTripButton() {
    return $('//android.widget.TextView[@text="Cancel Trip"]');
  }

}

module.exports = new CancelPage();
