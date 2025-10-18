class GoogleSignInPage {
  // Locators
  get googleButton() {
    return $('-android uiautomator:new UiSelector().text("Continue with Google")');
  }

  get accounts() {
    return $('id:com.google.android.gms:id/account_display_name');
  }

  get denyButton() {
    return $('id:com.android.permissioncontroller:id/permission_deny_and_dont_ask_again_button');
  }

  get setLocationText() {
    return $('-android uiautomator:new UiSelector().text("Set Location")');
  }

  /**
   * Handles the Google Sign-In flow.
   * Steps:
   * 1️⃣ Check if user is logged in with Google Sign-In
   * 2️⃣ If not logged in, click on Google button and sign in until "Set Location" is displayed
   */
  async signInWithGoogle() {
    console.log("🔐 Starting Google Sign-In process...");

    try {
      // Step 1: Check if user is already logged in
      if (await this.setLocationText.isDisplayed()) {
        console.log("✅ User is already logged in — skipping Google Sign-In.");
        return;
      }

      // Step 2: Tap “Continue with Google”
      await this.googleButton.waitForExist({ timeout: 10000 });
      console.log('✅ Found "Continue with Google" button → Clicking...');
      await this.googleButton.click();

      // Step 3: Wait for Google account list & choose first
      await driver.pause(10000);
      if (this.accounts.isDisplayed()) {
        console.log(
          `👤 Found a Google account(s) → Selecting...`
        );
        await this.accounts.click();
        await driver.pause(10000);
      } else {
        console.warn(
          "⚠️ No Google accounts found. Please ensure one is logged in on emulator."
        );
      }
      await driver.pause(5000);

      // Step 4: Handle possible permission alerts
      if (await this.denyButton.isDisplayed()) {
        console.log("🚫 Permission popup detected → Denying...");
        await this.denyButton.click();
        await driver.pause(5000);
      }

      // Step 5: Confirm login success
      console.log('🕒 Waiting for "Set Location" text...');
      await this.setLocationText.waitForExist({ timeout: 5000 });

      if (await this.setLocationText.isDisplayed()) {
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
  }
}

module.exports = new GoogleSignInPage();
