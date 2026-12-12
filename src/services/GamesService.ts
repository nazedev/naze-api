/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class GamesService {

    /**
     * Akinator Indonesia 20 Questions Game
     * Interactive Akinator game engine supporting session creation, answering questions, undo/back, and character proposals without browser automation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static akinator({
action,
gameId,
answer,
theme,
childMode,
}: {
action?: 'start' | 'answer' | 'back' | 'reject',
gameId?: string,
answer?: string,
theme?: string,
childMode?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/akinator',
            query: {
                'action': action,
                'game_id': gameId,
                'answer': answer,
                'theme': theme,
                'child_mode': childMode,
            },
        });
    }

    /**
     * Akinator Indonesia 20 Questions Game
     * Interactive Akinator game engine supporting session creation, answering questions, undo/back, and character proposals without browser automation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAkinator({
action,
gameId,
answer,
theme,
childMode,
}: {
action?: 'start' | 'answer' | 'back' | 'reject',
gameId?: string,
answer?: string,
theme?: string,
childMode?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/akinator',
            query: {
                'action': action,
                'game_id': gameId,
                'answer': answer,
                'theme': theme,
                'child_mode': childMode,
            },
        });
    }

    /**
     * Arena of Valor Player Stalker
     * Fetch Arena of Valor in-game player nickname, account validity, and top-up details by numeric player OpenID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aovStalk({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/aov-stalk',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Arena of Valor Player Stalker
     * Fetch Arena of Valor in-game player nickname, account validity, and top-up details by numeric player OpenID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAovStalk({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/aov-stalk',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Random Game Caklontong
     * Retrieve a random game question for Caklontong.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static caklontong(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/caklontong',
        });
    }

    /**
     * Draw Cards
     * Draw one or more cards from an existing deck.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cardsDraw({
deckId,
count,
}: {
deckId: string,
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/cards/draw',
            query: {
                'deck_id': deckId,
                'count': count,
            },
        });
    }

    /**
     * New Card Deck
     * Create and shuffle a new standard deck of cards.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cardsNew({
count,
}: {
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/cards/new',
            query: {
                'count': count,
            },
        });
    }

    /**
     * PC Game Deals
     * Find active deals for PC games.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cheapsharkDeals({
title,
}: {
title: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/cheapshark/deals',
            query: {
                'title': title,
            },
        });
    }

    /**
     * Search PC Games
     * Search for PC games and their cheapest historical price.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cheapsharkGames({
title,
}: {
title: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/cheapshark/games',
            query: {
                'title': title,
            },
        });
    }

    /**
     * Mobile Legends ID Checker
     * Check Mobile Legends Player Name using ID and Server ID
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static checkMl({
id,
server,
}: {
id: string,
server: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/check/ml',
            query: {
                'id': id,
                'server': server,
            },
        });
    }

    /**
     * Chess.com Player Stalker
     * Fetch Chess.com player profile, title, avatar, ratings across rapid, blitz, bullet, daily, and game records by username.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chessStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/chess-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Chess.com Player Stalker
     * Fetch Chess.com player profile, title, avatar, ratings across rapid, blitz, bullet, daily, and game records by username.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChessStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/chess-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Call of Duty Mobile Player Stalker
     * Fetch Call of Duty: Mobile player in-game nickname, verification status, and account details by numeric player OpenID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static codmStalk({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/codm-stalk',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Call of Duty Mobile Player Stalker
     * Fetch Call of Duty: Mobile player in-game nickname, verification status, and account details by numeric player OpenID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCodmStalk({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/codm-stalk',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Minecraft Avatar
     * Generate URL for a Minecraft player avatar face using UUID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static crafatarAvatar({
uuid,
size,
redirect,
}: {
uuid: string,
size?: number,
redirect?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/crafatar/avatar',
            query: {
                'uuid': uuid,
                'size': size,
                'redirect': redirect,
            },
        });
    }

    /**
     * Minecraft 3D Body
     * Generate URL for a Minecraft player 3D body render using UUID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static crafatarBody({
uuid,
size,
redirect,
}: {
uuid: string,
size?: number,
redirect?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/crafatar/body',
            query: {
                'uuid': uuid,
                'size': size,
                'redirect': redirect,
            },
        });
    }

    /**
     * Dota 2 Heroes
     * Get a list of all Dota 2 heroes with their stats and roles from OpenDota.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dotaHeroes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/dota/heroes',
        });
    }

    /**
     * Random Game Family100
     * Retrieve a random game question for Family100.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static family100(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/family100',
        });
    }

    /**
     * Free-to-Play Games List
     * Returns a list of free-to-play games, optionally filtered by category and platform.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static freeGames({
category,
platform,
}: {
category?: string,
platform?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/free/games',
            query: {
                'category': category,
                'platform': platform,
            },
        });
    }

    /**
     * Free Fire Player Stalker
     * Fetch Free Fire player nickname, account validity, region, and in-game details by numeric player UID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static freefireStalk({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/freefire-stalk',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Free Fire Player Stalker
     * Fetch Free Fire player nickname, account validity, region, and in-game details by numeric player UID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFreefireStalk({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/freefire-stalk',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Genshin Impact Player Stalker
     * Fetch Genshin Impact player profile, adventure rank level, world level, signature, achievements, Spiral Abyss progress, and character showcase using Enka.Network API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static genshinStalk({
uid,
}: {
uid: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/genshin-stalk',
            query: {
                'uid': uid,
            },
        });
    }

    /**
     * Genshin Impact Player Stalker
     * Fetch Genshin Impact player profile, adventure rank level, world level, signature, achievements, Spiral Abyss progress, and character showcase using Enka.Network API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGenshinStalk({
uid,
}: {
uid: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/genshin-stalk',
            query: {
                'uid': uid,
            },
        });
    }

    /**
     * Harry Potter Houses
     * Retrieve a list of the four Harry Potter Hogwarts houses with complete canonical lore.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static harrypotterHouses({
house,
}: {
house?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/harrypotter/houses',
            query: {
                'house': house,
            },
        });
    }

    /**
     * Harry Potter Spells
     * Retrieve a list of all Harry Potter spells.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static harrypotterSpells(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/harrypotter/spells',
        });
    }

    /**
     * Honkai Star Rail Player Stalker
     * Fetch Honkai: Star Rail player profile, Trailblaze Level, Equilibrium Level, signature, showcase characters with light cones, and achievements using Enka.Network API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hsrStalk({
uid,
}: {
uid: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/hsr-stalk',
            query: {
                'uid': uid,
            },
        });
    }

    /**
     * Honkai Star Rail Player Stalker
     * Fetch Honkai: Star Rail player profile, Trailblaze Level, Equilibrium Level, signature, showcase characters with light cones, and achievements using Enka.Network API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postHsrStalk({
uid,
}: {
uid: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/hsr-stalk',
            query: {
                'uid': uid,
            },
        });
    }

    /**
     * Lichess Player Stalker
     * Fetch Lichess player profile, title, ratings across bullet, blitz, rapid, classical, and total win/loss records by username.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static lichessStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/lichess-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Lichess Player Stalker
     * Fetch Lichess player profile, title, ratings across bullet, blitz, rapid, classical, and total win/loss records by username.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLichessStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/lichess-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Marvel Universe Characters
     * Retrieve a static list of top 15 Marvel Universe characters with names and first appearances.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static marvelCharacters(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/marvel/characters',
        });
    }

    /**
     * Minecraft Player Stalker
     * Fetch Minecraft player UUID, username history, skin texture, and 2D/3D avatars by username or UUID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static minecraftStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/minecraft-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Minecraft Player Stalker
     * Fetch Minecraft player UUID, username history, skin texture, and 2D/3D avatars by username or UUID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMinecraftStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/minecraft-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Minecraft Biomes
     * Get a list of all Minecraft biomes.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static minecraftBiomes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/minecraft/biomes',
        });
    }

    /**
     * Minecraft Mobs
     * Get a list of all Minecraft mobs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static minecraftMobs(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/minecraft/mobs',
        });
    }

    /**
     * Minecraft Server Status
     * Returns the online status and details of a Minecraft server.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static minecraftServerStatus({
host,
}: {
host: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/minecraft/server/status',
            query: {
                'host': host,
            },
        });
    }

    /**
     * Mobile Legends Player Stalker
     * Fetch Mobile Legends: Bang Bang (MLBB) player in-game nickname, verification status, and country by player user ID and server zone ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mlbbStalk({
id,
zoneId,
}: {
id: string,
zoneId?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/mlbb-stalk',
            query: {
                'id': id,
                'zoneId': zoneId,
            },
        });
    }

    /**
     * Mobile Legends Player Stalker
     * Fetch Mobile Legends: Bang Bang (MLBB) player in-game nickname, verification status, and country by player user ID and server zone ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMlbbStalk({
id,
zoneId,
}: {
id: string,
zoneId?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/mlbb-stalk',
            query: {
                'id': id,
                'zoneId': zoneId,
            },
        });
    }

    /**
     * OpenDota Matches
     * OpenDota Matches API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static opendotaMatches(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/opendota/matches',
        });
    }

    /**
     * OpenDota ProPlayers
     * OpenDota ProPlayers API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static opendotaProplayers(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/opendota/proplayers',
        });
    }

    /**
     * OpenDota Teams
     * OpenDota Teams API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static opendotaTeams(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/opendota/teams',
        });
    }

    /**
     * PokeAPI Berry
     * PokeAPI Berry API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiBerry(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/berry',
        });
    }

    /**
     * PokeAPI Contest
     * PokeAPI Contest API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiContest(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/contest',
        });
    }

    /**
     * PokeAPI Encounter
     * PokeAPI Encounter API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiEncounter(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/encounter',
        });
    }

    /**
     * PokeAPI Evolution
     * PokeAPI Evolution API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiEvolution(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/evolution',
        });
    }

    /**
     * PokeAPI Generation
     * PokeAPI Generation API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiGeneration(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/generation',
        });
    }

    /**
     * PokeAPI Item
     * PokeAPI Item API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiItem(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/item',
        });
    }

    /**
     * PokeAPI Location
     * PokeAPI Location API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiLocation(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/location',
        });
    }

    /**
     * PokeAPI Machine
     * PokeAPI Machine API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiMachine(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/machine',
        });
    }

    /**
     * PokeAPI Move
     * PokeAPI Move API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiMove(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/move',
        });
    }

    /**
     * PokeAPI Nature
     * PokeAPI Nature API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiNature(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/nature',
        });
    }

    /**
     * PokeAPI Pokedex
     * PokeAPI Pokedex API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiPokedex(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/pokedex',
        });
    }

    /**
     * PokeAPI Region
     * PokeAPI Region API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiRegion(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/region',
        });
    }

    /**
     * PokeAPI Stat
     * PokeAPI Stat API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiStat(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/stat',
        });
    }

    /**
     * PokeAPI Type
     * PokeAPI Type API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokeapiType(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokeapi/type',
        });
    }

    /**
     * Get Pokemon
     * Get Pokemon data by name or ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokemon({
name,
id,
}: {
name?: string,
id?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokemon',
            query: {
                'name': name,
                'id': id,
            },
        });
    }

    /**
     * Pokemon Ability Details
     * Get detailed information about a specific Pokemon ability.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokemonAbility({
ability,
}: {
ability: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokemon/ability',
            query: {
                'ability': ability,
            },
        });
    }

    /**
     * List Pokemon
     * Get a paginated list of all Pokemon.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokemonList({
limit,
offset,
}: {
limit?: number,
offset?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokemon/list',
            query: {
                'limit': limit,
                'offset': offset,
            },
        });
    }

    /**
     * Pokemon Move Details
     * Get detailed information about a specific Pokemon move.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokemonMove({
move,
}: {
move: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokemon/move',
            query: {
                'move': move,
            },
        });
    }

    /**
     * Pokemon by Type
     * Get all Pokemon of a specific type.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pokemonType({
type,
}: {
type: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/pokemon/type',
            query: {
                'type': type,
            },
        });
    }

    /**
     * Roblox Group Stalker
     * Fetch Roblox group details, owner, member count, description, and shout announcement by numeric group ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static robloxGroup({
groupId,
}: {
groupId: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/roblox-group',
            query: {
                'group_id': groupId,
            },
        });
    }

    /**
     * Roblox Group Stalker
     * Fetch Roblox group details, owner, member count, description, and shout announcement by numeric group ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRobloxGroup({
groupId,
}: {
groupId: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/roblox-group',
            query: {
                'group_id': groupId,
            },
        });
    }

    /**
     * Roblox Player Profile Stalker
     * Fetch complete Roblox player profile details by username, user ID, or profile link, including account creation date, bio, ban status, verification badge, friends count, follower/following count, 3D avatar render, headshot icon, and real-time presence.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static robloxStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/roblox-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Roblox Player Profile Stalker
     * Fetch complete Roblox player profile details by username, user ID, or profile link, including account creation date, bio, ban status, verification badge, friends count, follower/following count, 3D avatar render, headshot icon, and real-time presence.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRobloxStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/roblox-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Random Game Siapakahaku
     * Retrieve a random game question for Siapakahaku.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static siapakahaku(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/siapakahaku',
        });
    }

    /**
     * Steam Game Reviews & Sentiment
     * Get user review statistics, aggregate sentiment, and recent reviews for any Steam game or application by App ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static steamReviews({
appId,
}: {
appId: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/steam-reviews',
            query: {
                'appId': appId,
            },
        });
    }

    /**
     * Steam Profile and Community Player Stalker
     * Fetch public Steam player profile metadata by custom vanity URL, 64-bit SteamID, or profile link, including Steam level, badges, VAC ban status, trade ban status, member tenure, bio, real name, and avatar images.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static steamStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/steam-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Steam Profile and Community Player Stalker
     * Fetch public Steam player profile metadata by custom vanity URL, 64-bit SteamID, or profile link, including Steam level, badges, VAC ban status, trade ban status, member tenure, bio, real name, and avatar images.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSteamStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/steam-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Steam App Details
     * Returns store details for a Steam application by its app ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static steamApp({
appid,
}: {
appid: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/steam/app',
            query: {
                'appid': appid,
            },
        });
    }

    /**
     * Random Game Susunkata
     * Retrieve a random game question for Susunkata.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static susunkata(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/susunkata',
        });
    }

    /**
     * Random Game Tebakbendera
     * Retrieve a random game question for Tebakbendera.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tebakbendera(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/tebakbendera',
        });
    }

    /**
     * Random Game Tebakbendera2
     * Retrieve a random game question for Tebakbendera2.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tebakbendera2(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/tebakbendera2',
        });
    }

    /**
     * Random Game Tebakgambar
     * Retrieve a random game question for Tebakgambar.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tebakgambar(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/tebakgambar',
        });
    }

    /**
     * Random Game Tebakkalimat
     * Retrieve a random game question for Tebakkalimat.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tebakkalimat(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/tebakkalimat',
        });
    }

    /**
     * Random Game Tebakkata
     * Retrieve a random game question for Tebakkata.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tebakkata(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/tebakkata',
        });
    }

    /**
     * Random Game Tebakkimia
     * Retrieve a random game question for Tebakkimia.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tebakkimia(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/tebakkimia',
        });
    }

    /**
     * Random Game Tebaklirik
     * Retrieve a random game question for Tebaklirik.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tebaklirik(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/tebaklirik',
        });
    }

    /**
     * Random Game Tebaknegara
     * Retrieve a random game question for Tebaknegara.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tebaknegara(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/tebaknegara',
        });
    }

    /**
     * Random Game Tekateki
     * Retrieve a random game question for Tekateki.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tekateki(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/tekateki',
        });
    }

    /**
     * Twitch Streamer and Channel Stalker
     * Fetch public Twitch streamer profile information including user ID, display name, partner/affiliate status, total follower count, bio, real-time live streaming status, game category, avatar, and offline banner.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static twitchStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/twitch-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Twitch Streamer and Channel Stalker
     * Fetch public Twitch streamer profile information including user ID, display name, partner/affiliate status, total follower count, bio, real-time live streaming status, game category, avatar, and offline banner.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTwitchStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/twitch-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Zenless Zone Zero Player Stalker
     * Fetch Zenless Zone Zero player profile, Inter-Knot level, signature, and showcase agents by 10-digit in-game UID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static zzzStalk({
uid,
}: {
uid: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/games/zzz-stalk',
            query: {
                'uid': uid,
            },
        });
    }

    /**
     * Zenless Zone Zero Player Stalker
     * Fetch Zenless Zone Zero player profile, Inter-Knot level, signature, and showcase agents by 10-digit in-game UID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postZzzStalk({
uid,
}: {
uid: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/games/zzz-stalk',
            query: {
                'uid': uid,
            },
        });
    }

}