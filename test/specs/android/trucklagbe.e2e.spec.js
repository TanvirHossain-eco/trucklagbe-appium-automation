const LaunchPage = require("../../pom/android/launch.pom");
const GoogleSignInPage = require("../../pom/android/googleSignIn.pom");
const LocationPage = require("../../pom/android/location.pom");
const VehiclePage = require("../../pom/android/vehicle.pom");
const ProductPage = require("../../pom/android/product.pom");
const CancelPage = require("../../pom/android/cancel.pom");

describe("Truck Lagbe App E2E Testing", () => {
  it("Launch Truck Lagbe app", async () => {
    await LaunchPage.launchTruckLagbeApp();
  });

  it("Sign In or Sign Up with Google", async () => {
    await GoogleSignInPage.signInWithGoogle();
  });

  it("Select Pickup & Drop Locations", async () => {
    await LocationPage.selectPickupAndDrop();
  });

  it("Select the Vehicle Type", async () => {
    await VehiclePage.selectVehicle();
  });

  it("Select Product Type, Product Description & Confirm Order", async () => {
    await ProductPage.fillProductDetails();
  });

  it("Cancel The Test Order", async () => {
    await CancelPage.cancelOrder();
  });

  it("Exit the app", async () => {
    await driver.back();
    await driver.back();
    console.log("App closed");
  });
});
