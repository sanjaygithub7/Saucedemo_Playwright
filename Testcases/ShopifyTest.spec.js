import { test, expect } from "@playwright/test";
const validatedropdown = require("../helpers/dropdownHelper");

test("Verify successful application launch", async ({ page }) => {
  //Launch the application
  await page.goto("https://sauce-demo.myshopify.com/");

  //verify the home page is displayed
  const homepagecontent = page.locator("id=sauce-demo");
  await expect(homepagecontent).toBeVisible();

  //Verify the home page heading/title
  await expect(page).toHaveTitle("Sauce Demo");

  //verify the product listing is displayed
  const productlisting = page.locator("//section[@class='product-grid twelve columns alpha omega']");
  await expect(productlisting).toBeVisible();
});

test("Verify product listings on the homepage", async ({ page }) => {
  //Launch the application
  await page.goto("https://sauce-demo.myshopify.com/");

  //Verify the product listing is displayed
  const productlisting = page.locator("//section[@class='product-grid twelve columns alpha omega']");
  await expect(productlisting).toBeVisible();

  //retrive all product listing names
  const products = page.locator("//section[@class='product-grid twelve columns alpha omega']/div/a/h3");

  const productnames = await products.allTextContents();
  productnames.forEach((name) => {
    const trimmedname = name.trim();

    //Verify that the product listing contains at least one product
    expect(trimmedname.length).toBeGreaterThan(0);
    //print Product names
    console.log(trimmedname);
  });

  //Verify the product count >0
  const product = page.$$("//section[@class='product-grid twelve columns alpha omega']/div");
  expect((await product).length).toBeGreaterThan(0);

  //Verify the product price
  const productprices = page.locator("//section[@class='product-grid twelve columns alpha omega']/div/a/h4");

  const productprice = await productprices.allTextContents();

  expect(productprice.length).toBeGreaterThan(0);

  productprice.forEach((price) => {
    const convertedprice = parseFloat(price.replace(/[^0-9.]/g, ""));
    expect(convertedprice).toBeGreaterThan(0);
    console.log(convertedprice);
  });
});

test("Verify product search functionality", async ({ page }) => {
  //Launch the application
  await page.goto("https://sauce-demo.myshopify.com/");

  //Verify the search input is enabled and displayed
  const searchbox = page.getByRole("textbox", { name: "Search" });

  await expect(searchbox).toBeVisible();
  await expect(searchbox).toBeEnabled();

  await searchbox.fill("Grey jacket");

  await page.keyboard.press("Enter");

  const product = {
    name: "Grey jacket",
    price: 55.0,
  };
  //homepage should have gray jacket
  //Validate the product name
  const searchedproduct = page.getByRole("heading", {
    name: `${product.name}`,
  });
  const productprice = page.getByRole("heading", { name: `£${product.price}` });

  expect(searchedproduct).toBeVisible();
  expect(await searchedproduct.innerText()).toEqual(product.name);

  //Validate the price
  const getprice = await productprice.innerText();
  const convertedprice = parseFloat(getprice.replace(/[^0-9.]/g, ""));

  expect(convertedprice).toEqual(product.price);

  await page.close();
});

test("Verify product details on the product details page", async ({ page }) => {
  const productdata = [
    { name: "Grey jacket", price: 55.0, option: 1 },
    { name: "Noir jacket", price: 60.0, option: 2 },
    { name: "Striped top", price: 50.0, option: 0 },
  ];

  //Launch the application
  await page.goto("https://sauce-demo.myshopify.com/");

  //verify the home page is displayed
  const homepagecontent = page.locator("id=sauce-demo");
  await expect(homepagecontent).toBeVisible();

  //Select an existing product from the product listing
  await page.getByRole("heading", { name: `${productdata[0].name}` }).click();

  //Verify the product name on the details page
  await expect(page.getByRole("heading", { name: `${productdata[0].name}` })).toBeVisible();

  //Verify the product price on the details page
  await expect(page.getByRole("heading", { name: `£${productdata[0].price}` })).toBeVisible();

  //Verify the product image is displayed
  await expect(page.getByAltText("Product Image")).toBeVisible();

  //Verify the product description is displayed
  await expect(page.locator("//section[@id='product-info']")).toBeVisible();

  //Dynamically validate all dropdowns
  await validatedropdown(page, productdata[0].option);

  //Verify the Add to Cart button is displayed and enabled
  const buttonaddtocart = page.locator("//input[@id='add']");
  await expect(buttonaddtocart).toBeVisible();
  await expect(buttonaddtocart).toBeEnabled();

  await page.close();
});
