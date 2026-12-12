/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class FinanceService {

    /**
     * Indonesian Bank Transfer Codes Directory
     * Lookup 3-digit ATM transfer codes, clearing codes, and SWIFT codes for Indonesian banks and e-wallets.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bankCodes({
query,
}: {
query?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/bank-codes',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Indonesian Bank Transfer Codes Directory
     * Lookup 3-digit ATM transfer codes, clearing codes, and SWIFT codes for Indonesian banks and e-wallets.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBankCodes({
query,
}: {
query?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/finance/bank-codes',
            query: {
                'query': query,
            },
        });
    }

    /**
     * BIN and Credit Card Lookup
     * Look up credit or debit card issuing bank, card brand scheme, card type, tier, country, and Luhn validity by BIN (first 6 to 8 digits).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static binlist({
bin,
}: {
bin: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/binlist',
            query: {
                'bin': bin,
            },
        });
    }

    /**
     * BIN and Credit Card Lookup
     * Look up credit or debit card issuing bank, card brand scheme, card type, tier, country, and Luhn validity by BIN (first 6 to 8 digits).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBinlist({
bin,
}: {
bin: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/finance/binlist',
            query: {
                'bin': bin,
            },
        });
    }

    /**
     * Compound Interest Calculator
     * Calculate future value of an investment with compound interest.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateCompoundInterest({
principal,
rate,
years,
monthlyContribution,
}: {
principal: number,
rate: number,
years: number,
monthlyContribution?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/calculate/compound/interest',
            query: {
                'principal': principal,
                'monthly_contribution': monthlyContribution,
                'rate': rate,
                'years': years,
            },
        });
    }

    /**
     * Electricity Cost Calculator
     * Calculate the daily and monthly cost of running an electrical appliance based on its wattage.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateElectricityCost({
wattage,
hoursPerDay,
pricePerKwh,
}: {
wattage: number,
hoursPerDay: number,
pricePerKwh: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/calculate/electricity/cost',
            query: {
                'wattage': wattage,
                'hours_per_day': hoursPerDay,
                'price_per_kwh': pricePerKwh,
            },
        });
    }

    /**
     * Road Trip Fuel Calculator
     * Estimate the total fuel needed and the cost for a road trip based on distance and vehicle efficiency.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateFuelCost({
distanceKm,
efficiencyKmpl,
pricePerLiter,
}: {
distanceKm: number,
efficiencyKmpl: number,
pricePerLiter: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/calculate/fuel/cost',
            query: {
                'distance_km': distanceKm,
                'efficiency_kmpl': efficiencyKmpl,
                'price_per_liter': pricePerLiter,
            },
        });
    }

    /**
     * Loan / Mortgage Calculator
     * Calculate monthly payments for a loan or mortgage.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateLoan({
principal,
rate,
months,
}: {
principal: number,
rate: number,
months: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/calculate/loan',
            query: {
                'principal': principal,
                'rate': rate,
                'months': months,
            },
        });
    }

    /**
     * Multi-Discount (Diskon Bertumpuk)
     * Calculate the real final price of "Stacked Discounts" (e.g., 50% + 20% off) commonly found in malls.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateMultiDiscount({
price,
discounts,
}: {
price: number,
discounts: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/calculate/multi/discount',
            query: {
                'price': price,
                'discounts': discounts,
            },
        });
    }

    /**
     * Profit Margin Calculator
     * Calculate Gross Profit, Margin %, and Markup % from Cost and Revenue.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateProfitMargin({
cost,
revenue,
}: {
cost: number,
revenue: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/calculate/profit/margin',
            query: {
                'cost': cost,
                'revenue': revenue,
            },
        });
    }

    /**
     * Split Bill & Tip Calculator
     * Easily split a restaurant bill among friends, including custom tip percentages.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateSplitBill({
bill,
people,
tipPct,
}: {
bill: number,
people: number,
tipPct?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/calculate/split/bill',
            query: {
                'bill': bill,
                'tip_pct': tipPct,
                'people': people,
            },
        });
    }

    /**
     * Tax and Discount Calculator
     * Calculate final price after applying percentage discount and tax (VAT).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateTaxDiscount({
price,
discountPct,
taxPct,
}: {
price: number,
discountPct?: number,
taxPct?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/calculate/tax/discount',
            query: {
                'price': price,
                'discount_pct': discountPct,
                'tax_pct': taxPct,
            },
        });
    }

    /**
     * Zakat Maal Calculator
     * Calculate Islamic Zakat Maal (wealth tax) based on gold price, savings, assets, and debts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateZakatMaal({
goldPricePerGram,
savings,
debts,
}: {
goldPricePerGram: number,
savings: number,
debts?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/calculate/zakat/maal',
            query: {
                'gold_price_per_gram': goldPricePerGram,
                'savings': savings,
                'debts': debts,
            },
        });
    }

    /**
     * Countries by Currency
     * Get countries that use a specific currency code (e.g., USD, EUR, IDR).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static countryCurrency({
currency,
}: {
currency: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/country/currency',
            query: {
                'currency': currency,
            },
        });
    }

    /**
     * Currency Exchange Rates
     * Get latest foreign exchange rates. Optionally filter by target currencies.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static currency({
from,
to,
}: {
from?: string,
to?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/currency',
            query: {
                'from': from,
                'to': to,
            },
        });
    }

    /**
     * ISO 4217 Currency Codes Reference
     * Get a list of common ISO 4217 currency codes.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static currencyCodes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/currency/codes',
        });
    }

    /**
     * Currency Conversion
     * Convert an amount from one currency to another.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static currencyConvert({
amount,
from,
to,
}: {
amount: number,
from: string,
to: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/currency/convert',
            query: {
                'amount': amount,
                'from': from,
                'to': to,
            },
        });
    }

    /**
     * List Currencies
     * Get all available currencies from Frankfurter.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static currencyCurrencies(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/currency/currencies',
        });
    }

    /**
     * Historical Exchange Rates
     * Get exchange rates for a specific date (YYYY-MM-DD).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static currencyHistorical({
date,
from,
}: {
date: string,
from?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/currency/historical',
            query: {
                'date': date,
                'from': from,
            },
        });
    }

    /**
     * Live Currency Exchange Rates
     * Returns live exchange rates for a base currency using the open.er-api.com service.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static currencyRates({
base,
}: {
base?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/currency/rates',
            query: {
                'base': base,
            },
        });
    }

    /**
     * Frankfurter Currencies
     * Frankfurter Currencies API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static frankfurterCurrencies(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/frankfurter/currencies',
        });
    }

    /**
     * Frankfurter Historical
     * Frankfurter Historical API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static frankfurterHistorical(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/frankfurter/historical',
        });
    }

    /**
     * Frankfurter Timeseries
     * Frankfurter Timeseries API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static frankfurterTimeseries(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/frankfurter/timeseries',
        });
    }

    /**
     * KPR Flat vs Anuitas
     * Compare monthly payments and total interest between Flat Rate and Annuity/Effective Rate systems.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kprCompare({
principal,
rate,
tenor,
}: {
principal: number,
rate: number,
tenor: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/kpr/compare',
            query: {
                'principal': principal,
                'rate': rate,
                'tenor': tenor,
            },
        });
    }

    /**
     * Loan Amortization Schedule
     * Generates a month by month breakdown table of loan payments.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static loanSchedule({
principal,
ratePercent,
months,
}: {
principal: number,
ratePercent: number,
months: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/loan/schedule',
            query: {
                'principal': principal,
                'rate_percent': ratePercent,
                'months': months,
            },
        });
    }

    /**
     * 3. QRIS: Decoder & NMID Extractor
     * Extract merchant information, city, MCC, and National Merchant ID (NMID) from a QRIS string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qrisDecode({
qris,
}: {
qris: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/qris/decode',
            query: {
                'qris': qris,
            },
        });
    }

    /**
     * 1. QRIS: Static to Dynamic
     * Convert a static QRIS string into a dynamic QRIS with a locked payment amount.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qrisDynamic({
qris,
amount,
}: {
qris: string,
amount: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/qris/dynamic',
            query: {
                'qris': qris,
                'amount': amount,
            },
        });
    }

    /**
     * 6. QRIS: Image Generator
     * Generate a downloadable QR Code image URL from a QRIS string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qrisImage({
qris,
size,
}: {
qris: string,
size?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/qris/image',
            query: {
                'qris': qris,
                'size': size,
            },
        });
    }

    /**
     * 2. QRIS: Dynamic to Static
     * Convert a dynamic QRIS string back to a static QRIS by removing locked amounts and tips.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qrisStatic({
qris,
}: {
qris: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/qris/static',
            query: {
                'qris': qris,
            },
        });
    }

    /**
     * 5. QRIS: Add Tip / Tax
     * Inject a tip or tax request into the QRIS (Prompt, Fixed, or Percentage).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qrisTip({
qris,
type,
value,
}: {
qris: string,
type: 'prompt' | 'fixed' | 'percentage',
value?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/qris/tip',
            query: {
                'qris': qris,
                'type': type,
                'value': value,
            },
        });
    }

    /**
     * 4. QRIS: Security Validator
     * Check if a QRIS string is authentic or has been tampered with by validating its CRC-16 checksum.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qrisValidate({
qris,
}: {
qris: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/qris/validate',
            query: {
                'qris': qris,
            },
        });
    }

    /**
     * WallstreetBets Trending Stocks
     * Get the top 50 trending stocks discussed on r/wallstreetbets right now.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wallstreetbets(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/finance/wallstreetbets',
        });
    }

}