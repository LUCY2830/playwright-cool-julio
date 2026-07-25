import {expect, type Locator} from "@playwright/test";
import {BasePage} from "./BasePage";
import type {CountryCode,User} from "../../types";

export class LoginPage extends BasePage {
    readonly path = "/";

    //objects repository
    private txtUSername: string = "username";
    private txtPassword: string = "password";
    private btnMarket: string = "market-";
    private btnLogin: string = "login-button";
    private lblError: string = "login-error";

    //Accessors and mutators getters and setters

    private get usernameInput(): Locator {
        return this.tid(this.txtUSername);
    }

    private get passwordInput(): Locator {
        return this.tid(this.txtPassword);
    }

    private get signInButton(): Locator {
        return this.tid(this.btnLogin);

    }

    private get errorMessage(): Locator {
        return this.tid(this.lblError);
    }
     
    private marketFlag(countryCode: CountryCode): Locator{
        return this.tid(`${this.btnMarket}${countryCode}`);
        }
    }