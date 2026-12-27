/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class EntertainmentService {

    /**
     * Random Advice
     * Get a random piece of advice from Advice Slip API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static advice(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/advice',
        });
    }

    /**
     * Search Advice
     * Search advice slips by keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static adviceSearch({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/advice/search',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Anagram Solver
     * Find words that are anagrams of a given word.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anagram({
word,
}: {
word: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/anagram',
            query: {
                'word': word,
            },
        });
    }

    /**
     * Random Activity
     * Get a random activity suggestion to fight boredom.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bored({
type,
participants,
}: {
type?: 'education' | 'recreational' | 'social' | 'diy' | 'charity' | 'cooking' | 'relaxation' | 'music' | 'busywork',
participants?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/bored',
            query: {
                'type': type,
                'participants': participants,
            },
        });
    }

    /**
     * Activity Suggestion for Bored People
     * Get a random activity suggestion when you are bored. Falls back to an alternate API if primary is down.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static boredSuggestion(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/bored/suggestion',
        });
    }

    /**
     * Zodiac & Shio Calculator
     * Get Western Zodiac sign and Chinese Zodiac (Shio) animal based on birth date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateZodiac({
date,
}: {
date: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/calculate/zodiac',
            query: {
                'date': date,
            },
        });
    }

    /**
     * Draw Cards from Deck
     * Draws a specified number of random playing cards from a new deck.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cardsDraw({
count,
}: {
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/cards/draw',
            query: {
                'count': count,
            },
        });
    }

    /**
     * Chuck Norris Joke
     * Get a random Chuck Norris joke, optionally filtered by category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chucknorris({
category,
}: {
category?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/chucknorris',
            query: {
                'category': category,
            },
        });
    }

    /**
     * Chuck Norris Categories
     * Get all available joke categories.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chucknorrisCategories(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/chucknorris/categories',
        });
    }

    /**
     * Search Chuck Norris Jokes
     * Search Chuck Norris jokes by keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chucknorrisSearch({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/chucknorris/search',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Random Compliment Generator
     * Retrieve a random compliment from the Complimentr API with offline fallback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static compliment(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/compliment',
        });
    }

    /**
     * Corporate Bullshit Generator
     * Generate random corporate buzzword phrases.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static corporatebs(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/corporatebs',
        });
    }

    /**
     * Random Dad Joke
     * Get a random dad joke from icanhazdadjoke.com.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dadjokes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/dadjokes',
        });
    }

    /**
     * Search Dad Jokes
     * Search dad jokes by a keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dadjokesSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/dadjokes/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * All Emojis
     * Get a list of all emojis.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static emojiAll(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/emoji/all',
        });
    }

    /**
     * Emoji List by Category
     * Retrieve a map of all GitHub emoji names and their image URLs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static emojiList(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/emoji/list',
        });
    }

    /**
     * Random Emoji
     * Get a random emoji with HTML codes.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static emojiRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/emoji/random',
        });
    }

    /**
     * Random Single Emoji
     * Get a random emoji.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static emojiRandomSingle(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/emoji/random/single',
        });
    }

    /**
     * Excuse Generator
     * Generate a random excuse for when you need a way out.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static excuse(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/excuse',
        });
    }

    /**
     * Random Useless Fact
     * Get a random, verified useless fact.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static factsUseless(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/facts/useless',
        });
    }

    /**
     * Multi Coin Flipper
     * Flip one or multiple virtual coins.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funCoinFlip({
count,
}: {
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/coin/flip',
            query: {
                'count': count,
            },
        });
    }

    /**
     * Age of Death Predictor
     * A deterministic algorithm that predicts a persons lifespan and cause of death based solely on the letters of their name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funDeathPredictor({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/death/predictor',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Fortune Cookie
     * Crack open a virtual fortune cookie to get a wise saying and a set of lucky lottery numbers.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funFortuneCookie(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/fortune/cookie',
        });
    }

    /**
     * Gacha RNG Simulator
     * Simulates a gacha pull system with weighted probabilities (SSR: 1%, SR: 9%, R: 90%).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funGachaPull({
pulls,
}: {
pulls?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/gacha/pull',
            query: {
                'pulls': pulls,
            },
        });
    }

    /**
     * Name Love Calculator
     * Calculates the romantic compatibility (0-100%) between two names using a deterministic ASCII algorithm.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funLoveCalculator({
name1,
name2,
}: {
name1: string,
name2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/love/calculator',
            query: {
                'name1': name1,
                'name2': name2,
            },
        });
    }

    /**
     * Magic 8-Ball
     * Ask a yes/no question and get a mystical response from the Magic 8-Ball.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funMagic8Ball({
question,
}: {
question?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/magic/8ball',
            query: {
                'question': question,
            },
        });
    }

    /**
     * Past Life Revealer
     * Deterministically calculates who or what you were in your previous life based on your name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funPastLife({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/past/life',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Giant Random Number Generator
     * Generates a random number up to 10 Billion (10^10) and calculates fun mathematical properties about it.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funRandomNumber({
min,
max,
}: {
min?: number,
max?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/random/number',
            query: {
                'min': min,
                'max': max,
            },
        });
    }

    /**
     * Rock Paper Scissors vs AI
     * Play a round of Rock, Paper, Scissors against the API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funRps({
move,
}: {
move: 'rock' | 'paper' | 'scissors',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/rps',
            query: {
                'move': move,
            },
        });
    }

    /**
     * Virtual Wheel Spinner
     * Simulates a spinning wheel. Returns the final winner and the sequence of items it passed before stopping.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funSpinner({
options,
}: {
options: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/spinner',
            query: {
                'options': options,
            },
        });
    }

    /**
     * Deterministic Spirit Animal
     * Find out your true spirit animal. Guaranteed to give the exact same animal for the exact same name every time.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funSpiritAnimal({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/spirit/animal',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Virtual Tarot Reader
     * Pull random Major Arcana Tarot cards for a virtual reading.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funTarot({
spread,
}: {
spread?: 'single' | 'past_present_future',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/tarot',
            query: {
                'spread': spread,
            },
        });
    }

    /**
     * Truth or Dare
     * Generates a random Truth question or Dare challenge for party games.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funTruthOrDare({
type,
}: {
type?: 'truth' | 'dare' | 'random',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/truth/or/dare',
            query: {
                'type': type,
            },
        });
    }

    /**
     * Random Useless Fact
     * Get a completely random, useless, but entirely true fact to impress your friends.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funUselessFact(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/useless/fact',
        });
    }

    /**
     * Useless Superpower Generator
     * Find out your hidden, completely useless superpower deterministically mapped to your name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funUselessSuperpower({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/useless/superpower',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Word Scrambler
     * Shuffles the letters of a word completely.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funWordScramble({
word,
}: {
word: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/word/scramble',
            query: {
                'word': word,
            },
        });
    }

    /**
     * Zodiac Compatibility
     * Check astrological compatibility between two Zodiac signs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static funZodiacMatch({
sign1,
sign2,
}: {
sign1: string,
sign2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/fun/zodiac/match',
            query: {
                'sign1': sign1,
                'sign2': sign2,
            },
        });
    }

    /**
     * Band Name Generator
     * Generates a random indie, rock, or metal band name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static generateBandName(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/generate/band/name',
        });
    }

    /**
     * Random Giveaway Picker
     * Randomly pick one or more winners from a comma-separated list of names.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static generateRandomPicker({
options,
count,
}: {
options: string,
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/generate/random/picker',
            query: {
                'options': options,
                'count': count,
            },
        });
    }

    /**
     * RPG Dice Roller
     * Roll virtual dice using standard tabletop RPG notation (e.g. 2d6, 1d20).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static generateRollDice({
notation,
}: {
notation: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/generate/roll/dice',
            query: {
                'notation': notation,
            },
        });
    }

    /**
     * Superhero Name Generator
     * Generates a random superhero (or supervillain) name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static generateSuperhero(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/generate/superhero',
        });
    }

    /**
     * Genflix - Live TV Channels
     * List available live TV channels on Genflix.co.id.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static genflixLive({
locale = 'en',
}: {
locale?: 'en' | 'id',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/genflix/live',
            query: {
                'locale': locale,
            },
        });
    }

    /**
     * Genflix - Browse Catalog Pages
     * Fetch curated catalog pages (home, movies, animation, series) and featured sections from Genflix.co.id.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static genflixPages({
locale = 'en',
slug,
}: {
locale?: 'en' | 'id',
/** Optional page slug filter (e.g. home, movies, animation, series) **/
slug?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/genflix/pages',
            query: {
                'locale': locale,
                'slug': slug,
            },
        });
    }

    /**
     * Genflix - Search Movies & Series
     * Search movies or series in the Genflix.co.id streaming catalog.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static genflixSearch({
q,
type = 'movie',
page = 1,
perPage = 12,
locale = 'en',
}: {
/** Search keyword **/
q: string,
type?: 'movie' | 'series',
page?: number,
perPage?: number,
locale?: 'en' | 'id',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/genflix/search',
            query: {
                'q': q,
                'type': type,
                'page': page,
                'perPage': perPage,
                'locale': locale,
            },
        });
    }

    /**
     * Studio Ghibli Film Detail
     * Get a specific Studio Ghibli film by ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ghibliFilm({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/ghibli/film',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Studio Ghibli Films
     * Get all Studio Ghibli films with their details.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ghibliFilms(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/ghibli/films',
        });
    }

    /**
     * Studio Ghibli Characters
     * Get all Studio Ghibli characters (people).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ghibliPeople(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/ghibli/people',
        });
    }

    /**
     * HTTP Status Cat
     * Get a cat image for any HTTP status code.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static httpcat({
code,
redirect,
}: {
code: number,
redirect?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/httpcat',
            query: {
                'code': code,
                'redirect': redirect,
            },
        });
    }

    /**
     * Available HTTP Cat Codes
     * Get all HTTP status codes that have a cat image.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static httpcatCodes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/httpcat/codes',
        });
    }

    /**
     * Game of Thrones Character
     * Get data about a specific character from the A Song of Ice and Fire universe.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static iceandfireCharacter({
id,
}: {
id: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/iceandfire/character',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Imgflip Memes
     * Get top 100 popular meme templates from Imgflip.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static imgflipMemes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/imgflip/memes',
        });
    }

    /**
     * Evil Insult Generator
     * Generate a random evil insult.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static insult(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/insult',
        });
    }

    /**
     * JokeAPI v2
     * Get a joke from JokeAPI. Categories: Any, Programming, Misc, Dark, Pun, Spooky, Christmas.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jokeapi({
category,
}: {
category?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/jokeapi',
            query: {
                'category': category,
            },
        });
    }

    /**
     * JokeAPI Any
     * JokeAPI Any API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jokeapiAny(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/jokeapi/any',
        });
    }

    /**
     * Christmas Jokes
     * Get a random Christmas themed joke.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jokesChristmas(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/jokes/christmas',
        });
    }

    /**
     * Random Dark Humor Joke
     * Retrieve a random single-line dark humor joke from JokeAPI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jokesDark(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/jokes/dark',
        });
    }

    /**
     * Geek Jokes
     * Get a random geeky/programming joke.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jokesGeek(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/jokes/geek',
        });
    }

    /**
     * Random Programming Joke
     * Retrieve a random single-line programming joke from JokeAPI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jokesProgramming(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/jokes/programming',
        });
    }

    /**
     * Pun Jokes
     * Get a random pun joke.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jokesPun(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/jokes/pun',
        });
    }

    /**
     * Spooky Jokes
     * Get a random Halloween/Spooky joke.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jokesSpooky(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/jokes/spooky',
        });
    }

    /**
     * Kanye West Quote
     * Get a random Kanye West quote.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kanye(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/kanye',
        });
    }

    /**
     * Magic 8-Ball Answer
     * Returns a Magic 8-Ball style answer to any yes/no question.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static magic8Ball({
question,
}: {
question?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/magic8ball',
            query: {
                'question': question,
            },
        });
    }

    /**
     * Recent Memes (MemeGen)
     * Get a list of recently generated memes from memegen.link.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static memegenRecent(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/memegen/recent',
        });
    }

    /**
     * Text to Morse Code Converter
     * Encodes plain text to Morse code or decodes Morse code back to text. Use action=decode to reverse.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static morse({
text,
action,
}: {
text: string,
action?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/morse',
            query: {
                'text': text,
                'action': action,
            },
        });
    }

    /**
     * Music Scale & Chord Generator
     * Generate notes for musical scales and chords using semitone math.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static musicTheory({
root,
type,
category = 'chords',
}: {
root: string,
type: string,
category?: 'chords' | 'scales',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/music/theory',
            query: {
                'root': root,
                'type': type,
                'category': category,
            },
        });
    }

    /**
     * Number Trivia Facts
     * Returns a trivia, math, date, or year fact about a number.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static numbersFact({
number,
type,
}: {
number?: number,
type?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/numbers/fact',
            query: {
                'number': number,
                'type': type,
            },
        });
    }

    /**
     * Pig Latin Translator
     * Translates English text to Pig Latin. Handles capitalization and vowel-start words.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pigLatin({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/pig/latin',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Podcast Search via iTunes
     * Searches for podcasts using the iTunes Search API by keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static podcastsSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/podcasts/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Harry Potter Characters (PotterDB)
     * Get characters from the Harry Potter universe via PotterDB API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static potterdbCharacters({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/potterdb/characters',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * Random Inspirational Quote
     * Returns a random inspirational quote from ZenQuotes.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quoteRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/quote/random',
        });
    }

    /**
     * Breaking Bad Quotes
     * Get a random quote from Breaking Bad with resilient fallback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quotesBreakingbad(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/quotes/breakingbad',
        });
    }

    /**
     * The Office Quotes
     * Get a random quote from The Office with resilient fallback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quotesOffice(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/quotes/office',
        });
    }

    /**
     * Ron Swanson Quote
     * Get a random quote from Ron Swanson.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quotesRonswanson(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/quotes/ronswanson',
        });
    }

    /**
     * Simpsons Quotes
     * Get a random quote from The Simpsons with resilient fallback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quotesSimpsons(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/quotes/simpsons',
        });
    }

    /**
     * Random Trump Quotes
     * Get a random Donald Trump quote with resilient fallback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quotesTrump(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/quotes/trump',
        });
    }

    /**
     * Word Rhyme Finder
     * Returns words that rhyme with the given word using the Datamuse API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rhymes({
word,
}: {
word: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/rhymes',
            query: {
                'word': word,
            },
        });
    }

    /**
     * Rick and Morty Episode
     * Rick and Morty Episode API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rickAndMortyEpisode(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/rick/and/morty/episode',
        });
    }

    /**
     * Rick and Morty Location
     * Rick and Morty Location API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rickAndMortyLocation(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/rick/and/morty/location',
        });
    }

    /**
     * Rick and Morty Character
     * Get data about a specific Rick and Morty character by ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rickandmortyCharacter({
id,
}: {
id: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/rickandmorty/character',
            query: {
                'id': id,
            },
        });
    }

    /**
     * SWAPI Films
     * SWAPI Films API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static swapiFilms(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/swapi/films',
        });
    }

    /**
     * Star Wars Films List
     * Get a list of Star Wars films.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static swapiFilmsAll(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/swapi/films/all',
        });
    }

    /**
     * Star Wars Character
     * Get a Star Wars character by ID (SWAPI).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static swapiPerson({
id,
}: {
id: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/swapi/person',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Star Wars Planet
     * Get a Star Wars planet by ID (SWAPI).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static swapiPlanet({
id,
}: {
id: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/swapi/planet',
            query: {
                'id': id,
            },
        });
    }

    /**
     * SWAPI Planets
     * SWAPI Planets API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static swapiPlanets(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/swapi/planets',
        });
    }

    /**
     * SWAPI Species
     * SWAPI Species API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static swapiSpecies(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/swapi/species',
        });
    }

    /**
     * Star Wars Species List
     * Get a list of Star Wars species.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static swapiSpeciesAll(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/swapi/species/all',
        });
    }

    /**
     * SWAPI Starships
     * SWAPI Starships API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static swapiStarships(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/swapi/starships',
        });
    }

    /**
     * SWAPI Vehicles
     * SWAPI Vehicles API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static swapiVehicles(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/swapi/vehicles',
        });
    }

    /**
     * Text Alay & Spongebob
     * Convert normal text to 2010s Leetspeak or Spongebob Mocking text.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textAlay({
text,
mode = 'leetspeak',
}: {
text: string,
mode?: 'leetspeak' | 'spongebob',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/text/alay',
            query: {
                'text': text,
                'mode': mode,
            },
        });
    }

    /**
     * Text Alay & Spongebob
     * Convert normal text to 2010s Leetspeak or Spongebob Mocking text.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTextAlay({
text,
mode = 'leetspeak',
}: {
text: string,
mode?: 'leetspeak' | 'spongebob',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/entertainment/text/alay',
            query: {
                'text': text,
                'mode': mode,
            },
        });
    }

    /**
     * Sandi Tongkrongan
     * Convert text to Bahasa G (menyisipkan G di vokal) or Bahasa Walikan Malang.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textTongkrongan({
text,
tipe = 'walikan',
}: {
text: string,
tipe?: 'bahasag' | 'walikan',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/text/tongkrongan',
            query: {
                'text': text,
                'tipe': tipe,
            },
        });
    }

    /**
     * Sandi Tongkrongan
     * Convert text to Bahasa G (menyisipkan G di vokal) or Bahasa Walikan Malang.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTextTongkrongan({
text,
tipe = 'walikan',
}: {
text: string,
tipe?: 'bahasag' | 'walikan',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/entertainment/text/tongkrongan',
            query: {
                'text': text,
                'tipe': tipe,
            },
        });
    }

    /**
     * Upside Down Text
     * Flip text upside down using Unicode characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textUpsidedown({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/text/upsidedown',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Upside Down Text
     * Flip text upside down using Unicode characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTextUpsidedown({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/entertainment/text/upsidedown',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Trivia Questions
     * Get random trivia questions from Open Trivia DB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static trivia({
amount,
category,
difficulty,
type,
}: {
amount?: number,
category?: number,
difficulty?: 'easy' | 'medium' | 'hard',
type?: 'multiple' | 'boolean',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/trivia',
            query: {
                'amount': amount,
                'category': category,
                'difficulty': difficulty,
                'type': type,
            },
        });
    }

    /**
     * Trivia Categories
     * Get all available trivia categories.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static triviaCategories(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/trivia/categories',
        });
    }

    /**
     * TVMaze People Search
     * TVMaze People Search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tvmazePeopleSearch(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/tvmaze/people/search',
        });
    }

    /**
     * TVMaze Schedule
     * TVMaze Schedule API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tvmazeSchedule(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/tvmaze/schedule',
        });
    }

    /**
     * TV Shows Search
     * Search for TV shows using TVMaze API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tvmazeSearch({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/tvmaze/search',
            query: {
                'q': q,
            },
        });
    }

    /**
     * TVMaze Show Cast
     * TVMaze Show Cast API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tvmazeShowCast(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/tvmaze/show/cast',
        });
    }

    /**
     * TVMaze Show Episodes
     * TVMaze Show Episodes API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tvmazeShowEpisodes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/tvmaze/show/episodes',
        });
    }

    /**
     * Yes or No
     * Get a random Yes or No answer along with a corresponding GIF.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static yesno(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/entertainment/yesno',
        });
    }

}