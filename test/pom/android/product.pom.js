class ProductPage {
  get productTypeSelect() {
    return $('//android.widget.TextView[@text="Select"]');
  }
  get productType() {
    return $('//android.widget.TextView[@text="Electrical Equipment / Electronic Device"]');
  }
  get productDescription() {
    return $('//android.widget.EditText[@text="Write in details"]');
  }
  get productDescriptionTitle() {
    return $('//android.widget.TextView[@text="Product Details(Optional)"]');
  }
  get reviewButton() {
    return $('//android.widget.TextView[@text="Review"]');
  }
  get confirmButton() {
    return $('//android.widget.TextView[@text="Confirm"]');
  }

  async fillProductDetails() {
    console.log("📦 Starting product type selection & description flow...");
    try {
      await this.productTypeSelect.waitForExist({ timeout: 10000 });
      await this.productTypeSelect.click();
      await driver.pause(3000);

      await this.productType.waitForExist({ timeout: 5000 });
      await this.productType.click();
      await driver.pause(3000);

      await this.productDescription.waitForExist({ timeout: 5000 });
      await this.productDescription.click();
      await driver.keys("Testing the App");
      await this.productDescriptionTitle.click();
      await driver.pause(5000);

      await this.reviewButton.waitForExist({ timeout: 20000 });
      await this.reviewButton.click();
      await driver.pause(5000);

      await this.confirmButton.waitForExist({ timeout: 20000 });
      await this.confirmButton.click();
      await driver.pause(5000);
      console.log("✅ Successfully selected product type, provided description & confirmed order.");
    } catch (error) {
      console.error("🚨 Error while selecting product type, description & confirming order:", error.message);
      throw error;
    }
  }
}

module.exports = new ProductPage();
