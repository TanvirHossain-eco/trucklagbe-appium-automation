class LocationPage {
  get loadLocation() {
    return $('-android uiautomator:new UiSelector().text("Load Location")');
  }
  get unloadLocation() {
    return $('-android uiautomator:new UiSelector().text("Unload Location")');
  }
  get mohakhali() {
    return $('//android.widget.TextView[@text="MOHAKHALI DOHS"]');
  }
  get rangpur() {
    return $('//android.widget.TextView[@text="Rangpur Sadar"]');
  }

  async selectPickupAndDrop() {
    console.log("📍 Starting location selection flow...");
    try {
      await this.loadLocation.waitForExist({ timeout: 10000 });
      await this.loadLocation.click();
      await driver.pause(5000);

      console.log('⌨️ Typing "Mohakhali" into Load Location search box...');
      await driver.keys("Mohakhali");
      await driver.pause(5000);

      await this.mohakhali.waitForExist({ timeout: 5000 });
      console.log("📌 Selecting 'MOHAKHALI DOHS' as Pickup Location...");
      await this.mohakhali.click();

      await this.unloadLocation.waitForExist({ timeout: 5000 });
      await this.unloadLocation.click();
      await driver.pause(5000);

      console.log('⌨️ Typing "Rangpur Sadar" into Unload Location search box...');
      await driver.keys("Rangpur Sadar");
      await driver.pause(5000);

      await this.rangpur.waitForExist({ timeout: 5000 });
      console.log("📌 Selecting 'Rangpur Sadar' as Drop Location...");
      await this.rangpur.click();
      await driver.pause(5000);
    } catch (error) {
      console.error("🚨 Error while selecting locations:", error.message);
      throw error;
    }
  }
}

module.exports = new LocationPage();
