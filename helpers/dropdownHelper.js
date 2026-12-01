import { expect } from "@playwright/test";

//Reusable function for validating dropdowns in all pages with a single common locator
async function validatedropdown(page, option) {
  if (option !== 0) {
    for (let i = 1; i <= option; i++) {
      const inputlocator = page.locator(`//select[@id='product-select-option-${option - i}']`);
      console.log("Index:", option - i);
      await expect(inputlocator).toBeVisible();
      await expect(inputlocator).toBeEnabled();
    }
  } else {
    console.log("no dropdown to validate");
  }
}

module.exports = validatedropdown;
