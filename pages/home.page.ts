import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";

// Inheritance with Base Page
export class HomePage extends BasePage {
    readonly loginInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) { 
        super(page, '/');

        this.loginInput = this.page.getByTestId('login-field');
        this.passwordInput = this.page.getByTestId('password-field');
        this.loginButton = this.page.getByTestId('submit-button');
    }

    async loginWith(login: string, password: string) {
        await this.loginInput.fill(login);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}