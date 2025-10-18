class VehiclePage {
  get truckType() {
    return $('//android.widget.TextView[@text="7 Feet 1 Ton (Covered)"]');
  }
  get continueButton() {
    return $('//android.widget.TextView[@text="Continue"]');
  }
  get continueButton2() {
    return $('(//android.widget.TextView[@text="Continue"])[1]');
  }

  async selectVehicle() {
    console.log("🚚 Starting vehicle selection flow...");
    try {
      await this.truckType.waitForExist({ timeout: 10000 });
      await this.truckType.click();
      await driver.pause(3000);

      await this.continueButton.waitForExist({ timeout: 5000 });
      await this.continueButton.click();
      await driver.pause(3000);

      await this.continueButton2.waitForExist({ timeout: 5000 });
      await this.continueButton2.click();
      await driver.pause(3000);
    } catch (error) {
      console.error("🚨 Error while selecting vehicle type:", error.message);
      throw error;
    }
  }
}

module.exports = new VehiclePage();
