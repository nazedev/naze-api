/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class EducationService {

    /**
     * Astronauts in Space Now
     * Returns the list of astronauts currently aboard the ISS.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static astronautsCurrent(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/astronauts/current',
        });
    }

    /**
     * Brainly Search
     * This endpoint serves as a powerful educational tool by interfacing with the Brainly platform to fetch crowdsourced questions and verified answers. Given an academic query, it utilizes specialized scraping logic to securely bypass standard viewing restrictions and parses the resulting discussion threads. The endpoint returns a structured JSON payload containing the most relevant questions along with their highest-rated answers and detailed explanations. This is invaluable for developers creating dedicated homework helper bots, study companion applications, or community-driven educational platforms requiring reliable, programmatic access to extensive academic problem-solving databases.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static brainly({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/brainly',
            query: {
                'query': query,
            },
        });
    }

    /**
     * GPA / IPK Calculator
     * Calculate university GPA/IPK based on a list of letter grades and their corresponding credit hours.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateGpa({
grades,
credits,
}: {
grades: string,
credits: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/calculate/gpa',
            query: {
                'grades': grades,
                'credits': credits,
            },
        });
    }

    /**
     * Basic Statistical Calculator
     * Calculate the Mean, Median, Mode, Range, and Standard Deviation of a dataset of numbers.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateStatistics({
numbers,
}: {
numbers: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/calculate/statistics',
            query: {
                'numbers': numbers,
            },
        });
    }

    /**
     * Feels Like Weather Calculator
     * Calculate "Feels Like" temperature using Wind Chill (for cold) and Heat Index (for hot/humid) formulas.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateWeatherIndex({
tempC,
humidity,
windKph,
}: {
tempC: number,
humidity?: number,
windKph?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/calculate/weather/index',
            query: {
                'temp_c': tempC,
                'humidity': humidity,
                'wind_kph': windKph,
            },
        });
    }

    /**
     * GPS Coordinate Formatter
     * Convert Decimal Degrees (DD) coordinates (like Google Maps) into Degrees, Minutes, Seconds (DMS) format.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertCoordinates({
lat,
lon,
}: {
lat: number,
lon: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/convert/coordinates',
            query: {
                'lat': lat,
                'lon': lon,
            },
        });
    }

    /**
     * All-in-One Temperature Converter
     * Convert a temperature value to Celsius, Fahrenheit, Kelvin, and Rankine simultaneously.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertTemperature({
value,
unit,
}: {
value: number,
unit: 'C' | 'F' | 'K' | 'R',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/convert/temperature',
            query: {
                'value': value,
                'unit': unit,
            },
        });
    }

    /**
     * English Dictionary Lookup
     * Looks up definitions, phonetics, and usage examples for an English word.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dictionary({
word,
}: {
word: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/dictionary',
            query: {
                'word': word,
            },
        });
    }

    /**
     * Significant Earthquakes Feed
     * Returns significant earthquake events from USGS GeoJSON feed. Period options: hour, day, week, month.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static earthquakesSignificant({
period,
}: {
period?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/earthquakes/significant',
            query: {
                'period': period,
            },
        });
    }

    /**
     * NASA Exoplanet Archive
     * Fetches data on planets outside our solar system (Exoplanets) using the NASA Exoplanet Archive. Can filter specifically for Earth-like planets.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static exoplanets({
earthLike,
limit,
}: {
/** Filter only planets with Earth-like radius (0.8 to 1.5 Earth Radii) **/
earthLike?: boolean,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/exoplanets',
            query: {
                'earth_like': earthLike,
                'limit': limit,
            },
        });
    }

    /**
     * NASA Exoplanet Archive
     * Fetches data on planets outside our solar system (Exoplanets) using the NASA Exoplanet Archive. Can filter specifically for Earth-like planets.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postExoplanets({
earthLike,
limit,
}: {
/** Filter only planets with Earth-like radius (0.8 to 1.5 Earth Radii) **/
earthLike?: boolean,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/education/exoplanets',
            query: {
                'earth_like': earthLike,
                'limit': limit,
            },
        });
    }

    /**
     * Neighboring Galaxies (Local Group)
     * Provides structured data on the nearest neighboring galaxies in our Local Group (Andromeda, Magellanic Clouds, Triangulum, etc).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static galaxies(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/galaxies',
        });
    }

    /**
     * Neighboring Galaxies (Local Group)
     * Provides structured data on the nearest neighboring galaxies in our Local Group (Andromeda, Magellanic Clouds, Triangulum, etc).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGalaxies(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/education/galaxies',
        });
    }

    /**
     * Multi-category Trivia Questions
     * Returns trivia questions from The Trivia API, optionally filtered by category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geekTrivia({
limit,
category,
}: {
limit?: number,
category?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/geek/trivia',
            query: {
                'limit': limit,
                'category': category,
            },
        });
    }

    /**
     * Historical Births on This Day
     * Get historical celebrity births that happened on today's date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static historyBirths(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/history/births',
        });
    }

    /**
     * Historical Deaths on This Day
     * Get historical celebrity deaths that happened on today's date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static historyDeaths(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/history/deaths',
        });
    }

    /**
     * Historical Events on This Day
     * Get historical events that happened on today's date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static historyEvents(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/history/events',
        });
    }

    /**
     * Today in History
     * Returns historical events that happened on today or a specific date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static historyToday({
month,
day,
}: {
month?: number,
day?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/history/today',
            query: {
                'month': month,
                'day': day,
            },
        });
    }

    /**
     * Is Even API
     * Check if a number is even (humor/joke API).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static iseven({
number,
}: {
number: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/iseven',
            query: {
                'number': number,
            },
        });
    }

    /**
     * ISS Pass Time Over Location
     * Get International Space Station pass times and live orbital telemetry for a specific location.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static issPass({
lat,
lon,
}: {
lat: number,
lon: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/iss/pass',
            query: {
                'lat': lat,
                'lon': lon,
            },
        });
    }

    /**
     * ISS Real-Time Position
     * Returns the current real-time latitude and longitude of the ISS.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static issPosition(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/iss/position',
        });
    }

    /**
     * Evaluate Math Expression
     * Evaluate a mathematical expression (e.g., 2*(3+4), 10cm to inch, sin(45 deg)).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static math({
expr,
}: {
expr: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/math',
            query: {
                'expr': expr,
            },
        });
    }

    /**
     * Matrix Calculator
     * Calculate Determinant and Transpose of a 2x2 or 3x3 square matrix.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mathMatrix({
matrix,
}: {
matrix: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/math/matrix',
            query: {
                'matrix': matrix,
            },
        });
    }

    /**
     * Matrix Calculator
     * Calculate Determinant and Transpose of a 2x2 or 3x3 square matrix.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMathMatrix({
matrix,
}: {
matrix: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/education/math/matrix',
            query: {
                'matrix': matrix,
            },
        });
    }

    /**
     * Math Equation to Image
     * Convert a LaTeX mathematical equation to an image URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static math2Img({
latex,
format,
dpi,
redirect,
}: {
latex: string,
format?: 'png' | 'svg' | 'gif',
dpi?: number,
redirect?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/math2img',
            query: {
                'latex': latex,
                'format': format,
                'dpi': dpi,
                'redirect': redirect,
            },
        });
    }

    /**
     * NASA APOD by Specific Date
     * Returns NASA Astronomy Picture of the Day for a specific date (YYYY-MM-DD).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nasaApodDate({
date,
}: {
date: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/nasa/apod/date',
            query: {
                'date': date,
            },
        });
    }

    /**
     * NASA Asteroid Details
     * Get details about a specific Near Earth Object (Asteroid).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nasaAsteroid({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/nasa/asteroid',
            query: {
                'id': id,
            },
        });
    }

    /**
     * NASA EPIC Earth Images
     * Returns the 5 most recent NASA EPIC Earth imagery metadata.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nasaEpic(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/nasa/epic',
        });
    }

    /**
     * NASA Mars Weather
     * Get weather data from Mars (InSight mission).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nasaMarsWeather(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/nasa/mars/weather',
        });
    }

    /**
     * NASA Meteor Events (EONET)
     * Retrieve open NASA Earth Observatory Natural Event Tracker (EONET) events.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nasaMeteors(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/nasa/meteors',
        });
    }

    /**
     * NASA Near-Earth Objects
     * Returns today's near-Earth asteroid data from the NASA NeoWs API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nasaNeo(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/nasa/neo',
        });
    }

    /**
     * Newton Advanced Math
     * Advanced symbolic math calculation (simplify, factor, derive, integrate, zeroes, tangent, area, cos, sin, tan, arccos, arcsin, arctan, abs, log).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static newton({
operation,
expression,
}: {
operation: string,
expression: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/newton',
            query: {
                'operation': operation,
                'expression': expression,
            },
        });
    }

    /**
     * Nobel Laureates
     * Get a list of Nobel Prize laureates from the official API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nobelLaureates({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/nobel/laureates',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * Drake Equation (Alien Calculator)
     * Calculate the probability and estimated number of active, communicative extraterrestrial civilizations in the Milky Way galaxy.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceAstronomyDrake({
rStar = 2,
fp = 1,
ne = 0.4,
fl = 0.13,
fi = 0.1,
fc = 0.1,
l = 10000,
}: {
rStar?: number,
fp?: number,
ne?: number,
fl?: number,
fi?: number,
fc?: number,
l?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/astronomy/drake',
            query: {
                'r_star': rStar,
                'fp': fp,
                'ne': ne,
                'fl': fl,
                'fi': fi,
                'fc': fc,
                'l': l,
            },
        });
    }

    /**
     * Blood Type Predictor
     * Predict a child's possible blood type based on parents' blood types (Punnett Square logic).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceBiologyBloodtype({
fatherType,
fatherRh,
motherType,
motherRh,
}: {
fatherType: string,
fatherRh: string,
motherType: string,
motherRh: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/biology/bloodtype',
            query: {
                'father_type': fatherType,
                'father_rh': fatherRh,
                'mother_type': motherType,
                'mother_rh': motherRh,
            },
        });
    }

    /**
     * Molar Mass Calculator
     * Parse a flat chemical formula (e.g., C6H12O6) and calculate its molar mass.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceChemistryMolar({
formula,
}: {
formula: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/chemistry/molar',
            query: {
                'formula': formula,
            },
        });
    }

    /**
     * Crossref Scholarly Papers
     * Search for academic papers, journals, and DOI metadata on Crossref.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceCrossref({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/crossref',
            query: {
                'q': q,
            },
        });
    }

    /**
     * USGS Earthquakes
     * Get data on the most recent global earthquakes from the US Geological Survey.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceEarthquakes({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/earthquakes',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * Resistor Color Decoder
     * Decode 4-band resistor color codes to Ohms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceElectronicsResistor({
band1,
band2,
band3,
band4,
}: {
band1: string,
band2: string,
band3: string,
band4?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/electronics/resistor',
            query: {
                'band1': band1,
                'band2': band2,
                'band3': band3,
                'band4': band4,
            },
        });
    }

    /**
     * ITIS Taxonomy Search
     * Search the Integrated Taxonomic Information System for biological taxonomy by common name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceItis({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/itis',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Crossref Funders
     * Crossref Funders API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathCrossrefFunders(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/crossref/funders',
        });
    }

    /**
     * Crossref Journals
     * Crossref Journals API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathCrossrefJournals(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/crossref/journals',
        });
    }

    /**
     * Crossref Members
     * Crossref Members API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathCrossrefMembers(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/crossref/members',
        });
    }

    /**
     * ISRO Centers
     * ISRO Centers API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathIsroCenters(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/isro/centers',
        });
    }

    /**
     * ISRO Customer Satellites
     * ISRO Customer Satellites API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathIsroCustomerSatellites(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/isro/customer/satellites',
        });
    }

    /**
     * Newton Area
     * Newton Area API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathNewtonArea(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/newton/area',
        });
    }

    /**
     * Newton Cos
     * Newton Cos API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathNewtonCos(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/newton/cos',
        });
    }

    /**
     * Newton Derive
     * Newton Derive API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathNewtonDerive(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/newton/derive',
        });
    }

    /**
     * Newton Factor
     * Newton Factor API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathNewtonFactor(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/newton/factor',
        });
    }

    /**
     * Newton Integrate
     * Newton Integrate API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathNewtonIntegrate(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/newton/integrate',
        });
    }

    /**
     * Newton Tangent
     * Newton Tangent API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathNewtonTangent(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/newton/tangent',
        });
    }

    /**
     * Newton Zeroes
     * Newton Zeroes API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceMathNewtonZeroes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/math/newton/zeroes',
        });
    }

    /**
     * NASA Picture of the Day
     * Get the Astronomy Picture of the Day from NASA.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scienceNasaApod(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/nasa/apod',
        });
    }

    /**
     * Projectile Motion Calculator
     * Calculate the trajectory, max height, and flight time of a projectile thrown at a specific angle and velocity on Earth.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sciencePhysicsProjectile({
velocity,
angle,
}: {
velocity: number,
angle: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/physics/projectile',
            query: {
                'velocity': velocity,
                'angle': angle,
            },
        });
    }

    /**
     * Time Dilation Calculator
     * Calculate time dilation (Special Relativity) based on Lorentz factor for a traveler moving close to the speed of light.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sciencePhysicsRelativity({
velocity,
time,
}: {
velocity: number,
time: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/science/physics/relativity',
            query: {
                'velocity': velocity,
                'time': time,
            },
        });
    }

    /**
     * Solar System Bodies
     * Retrieves comprehensive astronomical data about planets, moons, and asteroids in our solar system (gravity, density, escape velocity, moons, etc).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static solarSystem({
body,
}: {
/** Name of the celestial body (e.g., mars, terre, jupiter, lune) **/
body: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/solar/system',
            query: {
                'body': body,
            },
        });
    }

    /**
     * Solar System Bodies
     * Retrieves comprehensive astronomical data about planets, moons, and asteroids in our solar system (gravity, density, escape velocity, moons, etc).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSolarSystem({
body,
}: {
/** Name of the celestial body (e.g., mars, terre, jupiter, lune) **/
body: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/education/solar/system',
            query: {
                'body': body,
            },
        });
    }

    /**
     * Planet Facts (Solar System)
     * Get facts about a planet in our solar system.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spacePlanet({
name,
}: {
name?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/space/planet',
            query: {
                'name': name,
            },
        });
    }

    /**
     * SpaceX Dragon Crew Members
     * Returns a list of SpaceX Dragon crew members.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spacexCrew(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/spacex/crew',
        });
    }

    /**
     * SpaceX Latest Launch
     * Returns data about the most recent SpaceX launch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spacexLaunchLatest(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/spacex/launch/latest',
        });
    }

    /**
     * SpaceX Rockets Database
     * Returns information about all SpaceX rockets.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spacexRockets(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/spacex/rockets',
        });
    }

    /**
     * Search Species (GBIF)
     * Search for species and taxonomy data across the Global Biodiversity Information Facility.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static speciesSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/species/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Street Map Search
     * This endpoint offers robust geographical lookup functionalities by leveraging the OpenStreetMap (OSM) architecture. By processing a specific location query, such as a city name, address, or notable landmark, it rapidly queries the open-source mapping database to retrieve precise geographic coordinates, bounding boxes, and detailed localized metadata. The resulting JSON response provides developers with the essential spatial data needed to integrate powerful mapping, routing, or location-based services into their applications without relying on proprietary, heavily rate-limited commercial map APIs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static streetMap({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/street-map',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Open Meteo Weather Forecast
     * Get current weather forecast for any latitude and longitude.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static weatherCurrent({
lat,
lng,
}: {
lat: number,
lng: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/weather/current',
            query: {
                'lat': lat,
                'lng': lng,
            },
        });
    }

    /**
     * Wikipedia Search
     * This endpoint provides comprehensive search capabilities across the vast Wikipedia knowledge base. By accepting a specific search query, it intelligently queries the Wikipedia API to retrieve detailed summaries, introductory paragraphs, and structured metadata for the requested topic. It efficiently parses and returns this wealth of information in a clean, easily consumable JSON format. This functionality is an essential resource for developers building educational utility bots, automated research assistants, or general-purpose knowledge aggregation applications, enabling instant programmatic access to the world largest online encyclopedia directly within their platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wikipedia({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/wikipedia',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Random Word with Definition
     * Get a random English word along with its definition.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wordRandomDefinition(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/word/random/definition',
        });
    }

    /**
     * World Bank Country Info
     * Get country metadata from the World Bank API (capital, region, income level).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static worldbankCountry({
country,
}: {
country: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/education/worldbank/country',
            query: {
                'country': country,
            },
        });
    }

}