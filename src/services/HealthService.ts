/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class HealthService {

    /**
     * Human Body Systems Reference
     * Returns a reference list of 10 human body systems with organs and functions. Optionally filter by system name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anatomySystems({
system,
}: {
system?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/anatomy/systems',
            query: {
                'system': system,
            },
        });
    }

    /**
     * BMI Calculator
     * Calculate Body Mass Index.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bmi({
weight,
height,
}: {
weight: number,
height: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/bmi',
            query: {
                'weight': weight,
                'height': height,
            },
        });
    }

    /**
     * BMR & Calorie Calculator
     * Calculate Basal Metabolic Rate (BMR) and daily calorie needs using the Mifflin-St Jeor equation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bmr({
weight,
height,
age,
gender,
}: {
weight: number,
height: number,
age: number,
gender: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/bmr',
            query: {
                'weight': weight,
                'height': height,
                'age': age,
                'gender': gender,
            },
        });
    }

    /**
     * Open Brewery DB
     * Search for breweries, cideries, and brewpubs by city.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static breweries({
city,
}: {
city: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/breweries',
            query: {
                'city': city,
            },
        });
    }

    /**
     * Recipe Portion Scaler
     * Scale ingredient amounts up or down based on your desired number of servings.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateRecipeScale({
originalServings,
desiredServings,
amounts,
}: {
originalServings: number,
desiredServings: number,
amounts: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/calculate/recipe/scale',
            query: {
                'original_servings': originalServings,
                'desired_servings': desiredServings,
                'amounts': amounts,
            },
        });
    }

    /**
     * Clinical Trials Search
     * Search clinical trials from ClinicalTrials.gov API v2 by keyword query.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static clinicalTrials({
query,
limit,
}: {
query: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/clinical/trials',
            query: {
                'query': query,
                'limit': limit,
            },
        });
    }

    /**
     * Cocktail Ingredient Details
     * Get detailed information about a cocktail ingredient.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cocktailIngredient({
ingredient,
}: {
ingredient: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/cocktail/ingredient',
            query: {
                'ingredient': ingredient,
            },
        });
    }

    /**
     * Search Cocktail Recipes by Name
     * Returns cocktail recipes matching the given name from TheCocktailDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cocktailSearch({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/cocktail/search',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Random Coffee Image
     * Get a random coffee image URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static coffee(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/coffee',
        });
    }

    /**
     * COVID-19 Global Stats
     * Get global COVID-19 statistics.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static covid(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/covid',
        });
    }

    /**
     * COVID-19 All Countries
     * Get COVID-19 statistics sorted by total cases for all countries.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static covidAll(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/covid/all',
        });
    }

    /**
     * COVID-19 by Country
     * Get COVID-19 statistics for a specific country.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static covidCountry({
country,
}: {
country: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/covid/country',
            query: {
                'country': country,
            },
        });
    }

    /**
     * Drug Label Information (FDA)
     * Returns drug label information from the FDA OpenFDA API by brand name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static drugLabel({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/drug/label',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Food Product by Barcode
     * Get nutrition and product info by barcode from Open Food Facts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static food({
barcode,
}: {
barcode: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/food',
            query: {
                'barcode': barcode,
            },
        });
    }

    /**
     * Random Cocktail Recipe
     * Get a random cocktail/drink recipe from TheCocktailDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static foodCocktailRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/food/cocktail/random',
        });
    }

    /**
     * OpenBreweryDB Random
     * OpenBreweryDB Random API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static foodDrinkOpenbrewerydbRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/food/drink/openbrewerydb/random',
        });
    }

    /**
     * OpenBreweryDB Search
     * OpenBreweryDB Search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static foodDrinkOpenbrewerydbSearch(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/food/drink/openbrewerydb/search',
        });
    }

    /**
     * Random Meal Recipe
     * Get a random food recipe with ingredients and instructions from TheMealDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static foodMealRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/food/meal/random',
        });
    }

    /**
     * Food Nutrition Facts
     * Search for food nutrition facts using USDA FoodData Central API with automatic Open Food Facts fallback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static foodNutrition({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/food/nutrition',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search Food Products
     * Search food products by name from Open Food Facts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static foodSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/food/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Vegan Meal Recipes
     * Retrieve a list of vegan meal recipes from TheMealDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static foodVegan(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/food/vegan',
        });
    }

    /**
     * Fruityvice Single Fruit
     * Get nutritional data of a specific fruit.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fruit({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/fruit',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Fruityvice All Fruits
     * Get data and nutritional info of all fruits.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fruits(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/fruits',
        });
    }

    /**
     * Water Intake Calculator
     * Calculate how many liters of water you should drink daily based on your weight and physical activity.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hydration({
weightKg,
activityLevel,
}: {
weightKg: number,
activityLevel?: 'low' | 'medium' | 'high',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/hydration',
            query: {
                'weight_kg': weightKg,
                'activity_level': activityLevel,
            },
        });
    }

    /**
     * Ideal Weight Calculator
     * Calculate normal and ideal body weight based on age and height using Creff's formula and standard BMI ranges.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static idealWeight({
height,
age,
}: {
height: number,
age: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/ideal/weight',
            query: {
                'height': height,
                'age': age,
            },
        });
    }

    /**
     * Meals by Cuisine/Area
     * Retrieve meals filtered by cuisine or geographic area.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mealAreas({
area,
}: {
area: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/meal/areas',
            query: {
                'area': area,
            },
        });
    }

    /**
     * All Meal Categories
     * Retrieve all meal categories from TheMealDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mealCategories(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/meal/categories',
        });
    }

    /**
     * Meals by Category
     * Returns a list of meals filtered by category from TheMealDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mealCategory({
category,
}: {
category: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/meal/category',
            query: {
                'category': category,
            },
        });
    }

    /**
     * Meal Recipe by ID
     * Retrieve a full meal recipe by its TheMealDB numeric ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mealLookup({
id,
}: {
id: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/meal/lookup',
            query: {
                'id': id,
            },
        });
    }

    /**
     * OpenFDA Device Events
     * OpenFDA Device Events API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static openfdaDeviceEvents(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/openfda/device/events',
        });
    }

    /**
     * OpenFDA Drug Events
     * OpenFDA Drug Events API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static openfdaDrugEvents(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/openfda/drug/events',
        });
    }

    /**
     * OpenFDA Drug Labels
     * OpenFDA Drug Labels API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static openfdaDrugLabels(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/openfda/drug/labels',
        });
    }

    /**
     * OpenFDA Drug NDC
     * OpenFDA Drug NDC API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static openfdaDrugNdc(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/openfda/drug/ndc',
        });
    }

    /**
     * OpenFDA Food Enforcement
     * OpenFDA Food Enforcement API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static openfdaFoodEnforcement(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/openfda/food/enforcement',
        });
    }

    /**
     * Masa Subur & HPL Calculator
     * Calculate menstrual cycle, ovulation day, fertile window, and estimated due date (HPL).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ovulation({
hpht,
cycle = 28,
}: {
hpht: string,
cycle?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/ovulation',
            query: {
                'hpht': hpht,
                'cycle': cycle,
            },
        });
    }

    /**
     * Ponderal Index Calculator
     * Calculate Ponderal Index (Corpulence Index) which is often more accurate than BMI for very tall or short individuals.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ponderalIndex({
weight,
height,
}: {
weight: number,
height: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/ponderal/index',
            query: {
                'weight': weight,
                'height': height,
            },
        });
    }

    /**
     * Sleep Cycle Calculator
     * Calculate the optimal time to go to bed based on your desired wake-up time to avoid waking up groggy.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sleepCycle({
wakeUpTime,
}: {
wakeUpTime: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health/sleep/cycle',
            query: {
                'wake_up_time': wakeUpTime,
            },
        });
    }

}