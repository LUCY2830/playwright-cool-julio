import {test, expect} from '@playwright/test';

const USERNAME = process.env.TEST_USER_USERNAME ?? "standard_user";
const PASSWORD = process.env.TEST_USER_PASSWORD ?? "pizza123";

test.describe("Smoke OmniPizza (M02)", () => {
    test("TC-01 - Catalog shows at least 1 pizza", async ({page}) =>{

    //Arrange
    await page.goto("/");

    //Act
    const h0neHeader = await page.getByRole('heading', { level: 1 }).textContent();
    console.log(h0neHeader);

    const welcomeHeader = await page.getByRole('heading', { name: "Welcome back!", level: 2 }).textContent();
    console.log(welcomeHeader);

    //const usernameLabel = await page.getByText('Username').textContent();
    const usernameLabel = await page.getByText("username").innerText();
    console.log(usernameLabel);

    const details = await page.getByText("Please enter your details",{exact: true}).innerText();
    console.log(details);

    await page.getByPlaceholder("standard_user").fill(USERNAME);
    await page.getByPlaceholder("pizza123").fill(PASSWORD);

    await page.getByRole("img", {name: "SA flag"}).click();

    //level 1
    await page.getByRole("button", {name: "/sign in/i"}).click();

    const pizzaCards = page.locator("[data-testid^='pizza-card-']");
    await expect(pizzaCards.first()).toBeVisible();
    const count = await pizzaCards.count(); 

    });