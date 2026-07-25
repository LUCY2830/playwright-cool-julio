export type CountryCode="MX"|"US"|"JP"|"CH";
export type Currency = "MXN"|"USD"|"CHF"|"JPY";
export interface User {
    username: string;
    password: string;
    role?: Role;
    description?: string;
}

export interface Market {
    code: CountryCode;
    currency: Currency;
    fullName: string;
    country: string;
    phone:string;
    address: string;
    colonia?: string;
    zipCode: string;
    taxRate?: number;
}