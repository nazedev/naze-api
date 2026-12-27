/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class DeveloperService {

    /**
     * APIs.guru Metrics
     * Get metrics about the APIs.guru OpenAPI directory.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static apisguruMetrics(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/apisguru/metrics',
        });
    }

    /**
     * Automated Android APK Builder
     * Convert and compile any website URL into a native Android WebView APK with customizable app name, package name, version, and icon.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static apkBuilder({
action,
url,
name,
packageName,
versionName,
versionCode,
iconUrl,
projectId,
}: {
action?: 'build' | 'queue' | 'status',
url?: string,
name?: string,
packageName?: string,
versionName?: string,
versionCode?: number,
iconUrl?: string,
projectId?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/apk/builder',
            query: {
                'action': action,
                'url': url,
                'name': name,
                'package_name': packageName,
                'version_name': versionName,
                'version_code': versionCode,
                'icon_url': iconUrl,
                'project_id': projectId,
            },
        });
    }

    /**
     * Automated Android APK Builder
     * Convert and compile any website URL into a native Android WebView APK with customizable app name, package name, version, and icon.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postApkBuilder({
action,
url,
name,
packageName,
versionName,
versionCode,
iconUrl,
projectId,
}: {
action?: 'build' | 'queue' | 'status',
url?: string,
name?: string,
packageName?: string,
versionName?: string,
versionCode?: number,
iconUrl?: string,
projectId?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/apk/builder',
            query: {
                'action': action,
                'url': url,
                'name': name,
                'package_name': packageName,
                'version_name': versionName,
                'version_code': versionCode,
                'icon_url': iconUrl,
                'project_id': projectId,
            },
        });
    }

    /**
     * Bacon Ipsum Generator
     * Generate meaty lorem ipsum text.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static baconipsum({
paragraphs,
}: {
paragraphs?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/baconipsum',
            query: {
                'paragraphs': paragraphs,
            },
        });
    }

    /**
     * Product Barcode (EAN/UPC) Lookup
     * Lookup product identity, brand, ingredients, packaging, Nutri-Score, and photos by barcode EAN-13 or UPC from packaging.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static barcodeLookup({
barcode,
}: {
barcode: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/barcode-lookup',
            query: {
                'barcode': barcode,
            },
        });
    }

    /**
     * Homebrew Formula & Package Stalker
     * Get package metadata, stable version, license, dependencies, and install analytics for any Homebrew formula.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static brewStalk({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/brew-stalk',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Offline CIDR / IPv4 Subnet Calculator
     * Calculate Network Address, Broadcast Address, and IP ranges from a CIDR block (e.g. 192.168.1.0/24) completely offline.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateCidrLocal({
cidr,
}: {
cidr: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/calculate/cidr/local',
            query: {
                'cidr': cidr,
            },
        });
    }

    /**
     * Can I Use Browser Support
     * Retrieve browser support data for a given web feature from the caniuse dataset.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static caniuse({
feature,
}: {
feature: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/caniuse',
            query: {
                'feature': feature,
            },
        });
    }

    /**
     * Get CDNJS Library
     * Get details of a specific library on CDNJS.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cdnjsLibrary({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/cdnjs/library',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Search CDNJS
     * Search for open source libraries hosted on CDNJS.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cdnjsSearch({
query,
limit,
}: {
query: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/cdnjs/search',
            query: {
                'query': query,
                'limit': limit,
            },
        });
    }

    /**
     * US Census Population Data
     * Returns 2020 US Census decennial population data for all states. First row is the header array.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static censusPopulation(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/census/population',
        });
    }

    /**
     * Cities in a Country
     * Returns a list of cities for a specified country.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cities({
country,
}: {
country: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/cities',
            query: {
                'country': country,
            },
        });
    }

    /**
     * Codeforces Programming Problems
     * Get a list of random problems from Codeforces.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static codeforcesProblems(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/codeforces/problems',
        });
    }

    /**
     * Corporate and Employee OSINT Intelligence
     * Investigate corporate structure via OpenCorporates registry data, Wikidata corporate hierarchy (CEOs, founders, board members), technical footprint on GitHub, and generate CrossLinked employee corporate email permutations.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static company({
company,
domain,
employees,
}: {
company: string,
domain?: string,
employees?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/company',
            query: {
                'company': company,
                'domain': domain,
                'employees': employees,
            },
        });
    }

    /**
     * Corporate and Employee OSINT Intelligence
     * Investigate corporate structure via OpenCorporates registry data, Wikidata corporate hierarchy (CEOs, founders, board members), technical footprint on GitHub, and generate CrossLinked employee corporate email permutations.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCompany({
company,
domain,
employees,
}: {
company: string,
domain?: string,
employees?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/company',
            query: {
                'company': company,
                'domain': domain,
                'employees': employees,
            },
        });
    }

    /**
     * HEX and RGB Color Converter
     * Converts HEX color codes to RGB or vice versa.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertColorCode({
color,
}: {
color: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/convert/color/code',
            query: {
                'color': color,
            },
        });
    }

    /**
     * Rust Crates.io Package Stalker
     * Fetch Rust crate details, latest version, downloads count, repository link, documentation URL, and categories from Crates.io.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cratesStalk({
crate,
}: {
crate: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/crates-stalk',
            query: {
                'crate': crate,
            },
        });
    }

    /**
     * Rust Crates.io Package Stalker
     * Fetch Rust crate details, latest version, downloads count, repository link, documentation URL, and categories from Crates.io.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCratesStalk({
crate,
}: {
crate: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/crates-stalk',
            query: {
                'crate': crate,
            },
        });
    }

    /**
     * Packagist Search
     * Search for PHP packages on Packagist.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static devPackagist({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/dev/packagist',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Platzi Fake Store Products
     * Get dummy e-commerce product data from Platzi Fake Store API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static devPlatziProducts({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/dev/platzi/products',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * PyPI Package Info
     * Get detailed information about a Python package from PyPI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static devPypi({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/dev/pypi',
            query: {
                'name': name,
            },
        });
    }

    /**
     * RubyGems Search
     * Search for Ruby packages (gems) on RubyGems.org.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static devRubygems({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/dev/rubygems',
            query: {
                'query': query,
            },
        });
    }

    /**
     * GitHub Meta
     * GitHub Meta API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubMeta(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/meta',
        });
    }

    /**
     * GitHub Repo Branches
     * GitHub Repo Branches API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubRepoBranches(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/repo/branches',
        });
    }

    /**
     * GitHub Repo Commits
     * GitHub Repo Commits API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubRepoCommits(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/repo/commits',
        });
    }

    /**
     * GitHub Repo Contributors
     * GitHub Repo Contributors API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubRepoContributors(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/repo/contributors',
        });
    }

    /**
     * GitHub Repo Forks
     * GitHub Repo Forks API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubRepoForks(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/repo/forks',
        });
    }

    /**
     * GitHub Repo Issues
     * GitHub Repo Issues API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubRepoIssues(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/repo/issues',
        });
    }

    /**
     * GitHub Repo Languages
     * Retrieve programming language breakdown (in bytes) for a GitHub repository.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubRepoLanguages({
owner = 'facebook',
repo = 'react',
}: {
owner?: string,
repo?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/repo/languages',
            query: {
                'owner': owner,
                'repo': repo,
            },
        });
    }

    /**
     * GitHub Repo Pulls
     * GitHub Repo Pulls API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubRepoPulls(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/repo/pulls',
        });
    }

    /**
     * GitHub Repo Releases
     * GitHub Repo Releases API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubRepoReleases(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/repo/releases',
        });
    }

    /**
     * GitHub Repo Tags
     * GitHub Repo Tags API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubRepoTags(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/repo/tags',
        });
    }

    /**
     * GitHub User Followers
     * GitHub User Followers API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubUserFollowers(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/user/followers',
        });
    }

    /**
     * GitHub User Following
     * GitHub User Following API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubUserFollowing(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/user/following',
        });
    }

    /**
     * GitHub User Gists
     * GitHub User Gists API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubUserGists(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/user/gists',
        });
    }

    /**
     * GitHub User Repos
     * GitHub User Repos API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubUserRepos(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/user/repos',
        });
    }

    /**
     * GitHub User Starred
     * GitHub User Starred API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static developmentGithubUserStarred(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/development/github/user/starred',
        });
    }

    /**
     * DigitalOcean Status
     * Get the current status of all DigitalOcean services.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static digitaloceanStatus(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/digitalocean/status',
        });
    }

    /**
     * Docker Hub User and Organization Stalker
     * Fetch public Docker Hub user or organization metadata including account type, company, location, join date, gravatar, total public repositories, and top container images with pull and star statistics.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dockerStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/docker-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Docker Hub User and Organization Stalker
     * Fetch public Docker Hub user or organization metadata including account type, company, location, join date, gravatar, total public repositories, and top container images with pull and star statistics.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDockerStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/docker-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Postman Echo
     * Echoes back the query parameters you send.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static echo({
message,
}: {
message?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/echo',
            query: {
                'message': message,
            },
        });
    }

    /**
     * Email OSINT & Breach Intelligence
     * Performs comprehensive email OSINT inspired by holehe, mosint, GHunt, and Infoga. Validates the email and its domain MX records, checks registration on major platforms (Twitter/X, Spotify, Duolingo, Gravatar), looks up PGP keys, searches GitHub users, and queries the LeakCheck breach database for known data leaks — all without API keys.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static email({
email,
checkSocials,
checkBreaches,
}: {
email: string,
checkSocials?: boolean,
checkBreaches?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/email',
            query: {
                'email': email,
                'check_socials': checkSocials,
                'check_breaches': checkBreaches,
            },
        });
    }

    /**
     * Email OSINT & Breach Intelligence
     * Performs comprehensive email OSINT inspired by holehe, mosint, GHunt, and Infoga. Validates the email and its domain MX records, checks registration on major platforms (Twitter/X, Spotify, Duolingo, Gravatar), looks up PGP keys, searches GitHub users, and queries the LeakCheck breach database for known data leaks — all without API keys.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postEmail({
email,
checkSocials,
checkBreaches,
}: {
email: string,
checkSocials?: boolean,
checkBreaches?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/email',
            query: {
                'email': email,
                'check_socials': checkSocials,
                'check_breaches': checkBreaches,
            },
        });
    }

    /**
     * Dummy Credit Card Generator
     * Generate algorithmically valid dummy credit card numbers for testing environments.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static generateCreditCard({
network,
}: {
network?: 'visa' | 'mastercard' | 'amex',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/generate/credit/card',
            query: {
                'network': network,
            },
        });
    }

    /**
     * Local Lorem Ipsum Generator
     * Generates standard placeholder text locally without any external API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static generateLoremIpsumLocal({
paragraphs,
}: {
paragraphs?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/generate/lorem/ipsum/local',
            query: {
                'paragraphs': paragraphs,
            },
        });
    }

    /**
     * Mock JSON User Generator
     * Instantly generate an array of realistic mock users for database seeding or UI testing.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static generateMockUsers({
count,
}: {
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/generate/mock/users',
            query: {
                'count': count,
            },
        });
    }

    /**
     * GitHub Public Gists
     * Retrieve the latest 10 public GitHub Gists.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubGists(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/github/gists',
        });
    }

    /**
     * GitIgnore Templates
     * Get official .gitignore templates for various languages and frameworks from GitHub.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubGitignore({
name,
}: {
name?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/github/gitignore',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Open Source Licenses
     * Get a list of commonly used open source licenses (MIT, Apache, etc) via GitHub API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubLicenses(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/github/licenses',
        });
    }

    /**
     * GitHub Repository Search
     * Search GitHub repositories by keyword, sorted by stars.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/github/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * GitHub User Search
     * Search GitHub users by keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubSearchUsers({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/github/search/users',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * GitHub User
     * Get public profile information for a GitHub user.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubUser({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/github/user',
            query: {
                'username': username,
            },
        });
    }

    /**
     * GitLab User and Project Stalker
     * Fetch public GitLab developer profile metadata by username or URL, including user ID, state, locked status, avatar, and recent public projects with star and fork counts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gitlabStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/gitlab-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * GitLab User and Project Stalker
     * Fetch public GitLab developer profile metadata by username or URL, including user ID, state, locked status, avatar, and recent public projects with star and fork counts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGitlabStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/gitlab-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Golang Module & Version Stalker
     * Get latest release info, commit hash, tag origin, and version history for any Go module from the official Go Proxy.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static golangStalk({
module,
}: {
module: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/golang-stalk',
            query: {
                'module': module,
            },
        });
    }

    /**
     * Gravatar User Profile Stalker
     * Fetch Gravatar user profile details, bio, high-resolution avatar, location, and verified social accounts by email or MD5 hash.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gravatarStalk({
email,
}: {
email: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/gravatar-stalk',
            query: {
                'email': email,
            },
        });
    }

    /**
     * Gravatar User Profile Stalker
     * Fetch Gravatar user profile details, bio, high-resolution avatar, location, and verified social accounts by email or MD5 hash.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGravatarStalk({
email,
}: {
email: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/gravatar-stalk',
            query: {
                'email': email,
            },
        });
    }

    /**
     * Public Holidays
     * Get public holidays for a given year and country (Nager.Date).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static holidays({
year,
countryCode,
}: {
year: number,
countryCode: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/holidays',
            query: {
                'year': year,
                'countryCode': countryCode,
            },
        });
    }

    /**
     * ISS Real-time Orbit & Satellite Tracker
     * Get real-time coordinates, velocity, altitude, and visibility telemetry of the International Space Station (ISS).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static issNow(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/iss-now',
        });
    }

    /**
     * JSONPlaceholder Posts
     * Get dummy posts for testing and prototyping.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jsonplaceholderPosts({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/jsonplaceholder/posts',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * JSR Package Stalker
     * Get package metadata, runtime compatibility matrix, quality score, and dependency stats from the JSR registry.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jsrStalk({
scope,
name,
pkg,
}: {
scope?: string,
name?: string,
pkg?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/jsr-stalk',
            query: {
                'scope': scope,
                'name': name,
                'pkg': pkg,
            },
        });
    }

    /**
     * Lorem Ipsum Text Generator
     * Generates lorem ipsum placeholder text with configurable paragraph count and length.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static loremIpsum({
paragraphs,
length,
}: {
paragraphs?: number,
length?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/lorem/ipsum',
            query: {
                'paragraphs': paragraphs,
                'length': length,
            },
        });
    }

    /**
     * Generate Lorem Sentences
     * Generate Lorem Ipsum sentences.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static loremSentences({
n,
}: {
n?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/lorem/sentences',
            query: {
                'n': n,
            },
        });
    }

    /**
     * NPM Package Author and Maintainer Stalker
     * Fetch public NPM packages, maintainer email, total packages count, package metadata, versions, and repository links for a given author or maintainer.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static npmStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/npm-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * NPM Package Author and Maintainer Stalker
     * Fetch public NPM packages, maintainer email, total packages count, package metadata, versions, and repository links for a given author or maintainer.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNpmStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/npm-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * NPM Package Downloads
     * Get download counts for an NPM package for the last month.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static npmDownloads({
_package,
}: {
_package: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/npm/downloads',
            query: {
                'package': _package,
            },
        });
    }

    /**
     * NPM Package Info
     * Get detailed information about an NPM package.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static npmPackage({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/npm/package',
            query: {
                'name': name,
            },
        });
    }

    /**
     * NPM Package Search
     * Search for NPM packages by keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static npmSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/npm/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * People and Human Name OSINT Investigator
     * Conducts multi-source OSINT reconnaissance on an individual name. Discovers exposed documents (PDF, DOC, XLS), paste site dumps, Wikipedia biographical entities, Crossref academic publications, GitHub profiles, and community discussions without needing API keys.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static person({
name,
exact,
}: {
name: string,
exact?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/person',
            query: {
                'name': name,
                'exact': exact,
            },
        });
    }

    /**
     * People and Human Name OSINT Investigator
     * Conducts multi-source OSINT reconnaissance on an individual name. Discovers exposed documents (PDF, DOC, XLS), paste site dumps, Wikipedia biographical entities, Crossref academic publications, GitHub profiles, and community discussions without needing API keys.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPerson({
name,
exact,
}: {
name: string,
exact?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/person',
            query: {
                'name': name,
                'exact': exact,
            },
        });
    }

    /**
     * Phone Number OSINT & Existence Checker
     * Parses and validates an international phone number using Google's libphonenumber, extracts metadata (country, type, format), and checks if the number is registered on major platforms (Snapchat, Instagram, Amazon). Inspired by PhoneInfoga and Ignorant. No API key required.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static phone({
phone,
checkSocials,
}: {
phone: string,
checkSocials?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/phone',
            query: {
                'phone': phone,
                'check_socials': checkSocials,
            },
        });
    }

    /**
     * Phone Number OSINT & Existence Checker
     * Parses and validates an international phone number using Google's libphonenumber, extracts metadata (country, type, format), and checks if the number is registered on major platforms (Snapchat, Instagram, Amazon). Inspired by PhoneInfoga and Ignorant. No API key required.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPhone({
phone,
checkSocials,
}: {
phone: string,
checkSocials?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/phone',
            query: {
                'phone': phone,
                'check_socials': checkSocials,
            },
        });
    }

    /**
     * World Population Data
     * Returns population data for all countries, or for a specific country if provided.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static population({
country,
}: {
country?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/population',
            query: {
                'country': country,
            },
        });
    }

    /**
     * Random User Data
     * Generate fake random user profiles with name, email, photo, location, etc.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static randomuser({
count,
gender,
nat,
seed,
}: {
count?: number,
gender?: 'male' | 'female',
nat?: string,
seed?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/randomuser',
            query: {
                'count': count,
                'gender': gender,
                'nat': nat,
                'seed': seed,
            },
        });
    }

    /**
     * Attack Surface and Network Infrastructure Reconnaissance
     * Performs comprehensive passive infrastructure recon and attack surface mapping inspired by OWASP Amass and Subfinder. Enumerates multi-source subdomains, discovers open ports via Shodan InternetDB, resolves full DNS topologies, maps ASN and hosting ISP, and fingerprints web server technologies without sending intrusive packets to the target.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static recon({
target,
}: {
target: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/recon',
            query: {
                'target': target,
            },
        });
    }

    /**
     * Attack Surface and Network Infrastructure Reconnaissance
     * Performs comprehensive passive infrastructure recon and attack surface mapping inspired by OWASP Amass and Subfinder. Enumerates multi-source subdomains, discovers open ports via Shodan InternetDB, resolves full DNS topologies, maps ASN and hosting ISP, and fingerprints web server technologies without sending intrusive packets to the target.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRecon({
target,
}: {
target: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/recon',
            query: {
                'target': target,
            },
        });
    }

    /**
     * Reqres Dummy Users
     * Get paginated dummy user data for UI testing from Reqres.in.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static reqresUsers({
page,
}: {
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/reqres/users',
            query: {
                'page': page,
            },
        });
    }

    /**
     * StackOverflow Questions
     * Retrieve recent StackOverflow questions filtered by tag.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static stackoverflowQuestions({
tag,
limit,
}: {
tag?: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/stackoverflow/questions',
            query: {
                'tag': tag,
                'limit': limit,
            },
        });
    }

    /**
     * DummyJSON Auth Users
     * DummyJSON Auth Users API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonAuthUsers(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/auth/users',
        });
    }

    /**
     * DummyJSON Carts
     * DummyJSON Carts API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonCarts(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/carts',
        });
    }

    /**
     * DummyJSON Carts User
     * DummyJSON Carts User API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonCartsUser(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/carts/user',
        });
    }

    /**
     * DummyJSON Comments
     * DummyJSON Comments API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonComments(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/comments',
        });
    }

    /**
     * DummyJSON Comments Post
     * DummyJSON Comments Post API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonCommentsPost(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/comments/post',
        });
    }

    /**
     * DummyJSON HTTP 200
     * DummyJSON HTTP 200 API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonHttp200(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/http/200',
        });
    }

    /**
     * DummyJSON Posts
     * DummyJSON Posts API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonPosts(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/posts',
        });
    }

    /**
     * DummyJSON Posts Search
     * DummyJSON Posts Search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonPostsSearch(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/posts/search',
        });
    }

    /**
     * DummyJSON Product Categories
     * DummyJSON Product Categories API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonProductCategories(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/product/categories',
        });
    }

    /**
     * DummyJSON Products Search
     * DummyJSON Products Search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonProductsSearch(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/products/search',
        });
    }

    /**
     * DummyJSON Products Select
     * DummyJSON Products Select API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonProductsSelect(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/products/select',
        });
    }

    /**
     * DummyJSON Quotes
     * DummyJSON Quotes API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonQuotes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/quotes',
        });
    }

    /**
     * DummyJSON Recipes
     * DummyJSON Recipes API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonRecipes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/recipes',
        });
    }

    /**
     * DummyJSON Recipes Search
     * DummyJSON Recipes Search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonRecipesSearch(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/recipes/search',
        });
    }

    /**
     * DummyJSON Recipes Tag
     * DummyJSON Recipes Tag API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonRecipesTag(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/recipes/tag',
        });
    }

    /**
     * DummyJSON Recipes Tags
     * DummyJSON Recipes Tags API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonRecipesTags(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/recipes/tags',
        });
    }

    /**
     * DummyJSON Todos
     * DummyJSON Todos API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonTodos(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/todos',
        });
    }

    /**
     * DummyJSON Todos Random
     * DummyJSON Todos Random API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonTodosRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/todos/random',
        });
    }

    /**
     * DummyJSON Todos User
     * DummyJSON Todos User API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonTodosUser(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/todos/user',
        });
    }

    /**
     * DummyJSON Users
     * DummyJSON Users API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonUsers(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/users',
        });
    }

    /**
     * DummyJSON Users Filter
     * DummyJSON Users Filter API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonUsersFilter(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/users/filter',
        });
    }

    /**
     * DummyJSON Users Search
     * DummyJSON Users Search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonUsersSearch(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/users/search',
        });
    }

    /**
     * DummyJSON Users Select
     * DummyJSON Users Select API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataDummyjsonUsersSelect(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/dummyjson/users/select',
        });
    }

    /**
     * JSONPlaceholder Album Photos
     * JSONPlaceholder Album Photos API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataJsonplaceholderAlbumPhotos(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/jsonplaceholder/album/photos',
        });
    }

    /**
     * JSONPlaceholder Albums
     * JSONPlaceholder Albums API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataJsonplaceholderAlbums(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/jsonplaceholder/albums',
        });
    }

    /**
     * JSONPlaceholder Photos
     * JSONPlaceholder Photos API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataJsonplaceholderPhotos(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/jsonplaceholder/photos',
        });
    }

    /**
     * JSONPlaceholder Post Comments
     * JSONPlaceholder Post Comments API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataJsonplaceholderPostComments(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/jsonplaceholder/post/comments',
        });
    }

    /**
     * JSONPlaceholder Todos
     * JSONPlaceholder Todos API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataJsonplaceholderTodos(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/jsonplaceholder/todos',
        });
    }

    /**
     * JSONPlaceholder User Albums
     * JSONPlaceholder User Albums API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataJsonplaceholderUserAlbums(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/jsonplaceholder/user/albums',
        });
    }

    /**
     * JSONPlaceholder User Posts
     * JSONPlaceholder User Posts API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataJsonplaceholderUserPosts(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/jsonplaceholder/user/posts',
        });
    }

    /**
     * JSONPlaceholder User Todos
     * JSONPlaceholder User Todos API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataJsonplaceholderUserTodos(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/jsonplaceholder/user/todos',
        });
    }

    /**
     * JSONPlaceholder Users
     * JSONPlaceholder Users API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDataJsonplaceholderUsers(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/data/jsonplaceholder/users',
        });
    }

    /**
     * DummyJSON Products
     * Get dummy e-commerce product data from DummyJSON.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static testDummyjsonProducts({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/test/dummyjson/products',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * Variable Case Converter
     * Convert a standard text string into all programming variable formats (camelCase, snake_case, PascalCase, etc) simultaneously.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textCasing({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/text/casing',
            query: {
                'text': text,
            },
        });
    }

    /**
     * HTML Entity Encoder/Decoder
     * Safely encode HTML special characters to prevent XSS, or decode them back to plain text.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textHtmlEntities({
text,
action,
}: {
text: string,
action?: 'encode' | 'decode',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/text/html/entities',
            query: {
                'text': text,
                'action': action,
            },
        });
    }

    /**
     * SEO Slug Generator
     * Convert a text title into a URL-friendly SEO slug.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textSlug({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/text/slug',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Trending GitHub Repositories
     * Returns trending GitHub repositories filtered optionally by language.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static trendingGithub({
language,
limit,
}: {
language?: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/trending/github',
            query: {
                'language': language,
                'limit': limit,
            },
        });
    }

    /**
     * Search Universities
     * Search for universities around the world by name or country.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static universitiesSearch({
country,
name,
}: {
country?: string,
name?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/universities/search',
            query: {
                'country': country,
                'name': name,
            },
        });
    }

    /**
     * Username Availability & Existence Checker
     * Checks whether a username exists across 500+ websites using the WhatsMyName dataset. Returns a list of platforms where the username was found, not found, or could not be determined. Heavily protected sites (Cloudflare/CAPTCHA) are skipped for reliability.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static username({
username,
cat,
foundOnly,
}: {
username: string,
cat?: string,
foundOnly?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/username',
            query: {
                'username': username,
                'cat': cat,
                'found_only': foundOnly,
            },
        });
    }

    /**
     * Username Availability & Existence Checker
     * Checks whether a username exists across 500+ websites using the WhatsMyName dataset. Returns a list of platforms where the username was found, not found, or could not be determined. Heavily protected sites (Cloudflare/CAPTCHA) are skipped for reliability.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postUsername({
username,
cat,
foundOnly,
}: {
username: string,
cat?: string,
foundOnly?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/username',
            query: {
                'username': username,
                'cat': cat,
                'found_only': foundOnly,
            },
        });
    }

    /**
     * Screen Aspect Ratio Calculator
     * Calculate the aspect ratio of any screen or image resolution.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesAspectRatio({
width,
height,
}: {
width: number,
height: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/aspect/ratio',
            query: {
                'width': width,
                'height': height,
            },
        });
    }

    /**
     * CSS Minifier
     * Compress and minify raw CSS code by removing comments, whitespace, and line breaks.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesCssMinify({
css,
}: {
css: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/css/minify',
            query: {
                'css': css,
            },
        });
    }

    /**
     * cURL Command to JSON
     * Deconstruct a raw bash cURL command into a structured JSON object (Method, URL, Headers, Body) for easy porting to Node.js.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesCurlParser({
curl,
}: {
curl: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/curl/parser',
            query: {
                'curl': curl,
            },
        });
    }

    /**
     * Base64 to Data URI & Size
     * Wrap raw Base64 strings into HTML/CSS Data URIs and calculate their approximate file size in Kilobytes.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesDataUri({
base64,
mime,
}: {
base64: string,
mime?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/data/uri',
            query: {
                'base64': base64,
                'mime': mime,
            },
        });
    }

    /**
     * JSON Formatter & Minifier
     * Format or minify a raw JSON string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesFormatJson({
json,
minify,
}: {
json: string,
minify?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/format/json',
            query: {
                'json': json,
                'minify': minify,
            },
        });
    }

    /**
     * JWT Token Decoder
     * Decode the payload of a JSON Web Token (JWT). No signature validation is performed.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesJwtDecode({
token,
}: {
token: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/jwt/decode',
            query: {
                'token': token,
            },
        });
    }

    /**
     * Database Pagination Helper
     * Calculate total pages, database OFFSET and LIMIT parameters based on current page and total items.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesPagination({
totalItems,
page,
perPage,
}: {
totalItems: number,
page?: number,
perPage?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/pagination',
            query: {
                'total_items': totalItems,
                'page': page,
                'per_page': perPage,
            },
        });
    }

    /**
     * URL & Query Parser
     * Deconstruct a full URL into its components (protocol, host, path) and parse its query strings into JSON.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesParseUrl({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/parse/url',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Regex Tester & Matcher
     * Test a Regular Expression against a string and return all matches, capture groups, and indices.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesRegexTest({
pattern,
text,
flags,
}: {
pattern: string,
text: string,
flags?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/regex/test',
            query: {
                'pattern': pattern,
                'flags': flags,
                'text': text,
            },
        });
    }

    /**
     * Semantic Versioning (SemVer) Compare
     * Compare two software version strings (e.g. 1.2.10 vs 1.3.0) to determine which is newer.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesSemverCompare({
v1,
v2,
}: {
v1: string,
v2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/semver/compare',
            query: {
                'v1': v1,
                'v2': v2,
            },
        });
    }

    /**
     * Basic SQL Beautifier
     * Format flat SQL queries into readable, multi-line indented strings.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesSqlFormat({
sql,
}: {
sql: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/sql/format',
            query: {
                'sql': sql,
            },
        });
    }

    /**
     * User-Agent Parser
     * Parse browser, OS, and device type from a User-Agent string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesUserAgent({
ua,
}: {
ua?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/utilities/user/agent',
            query: {
                'ua': ua,
            },
        });
    }

    /**
     * UUID v4 Generator
     * Generates one or more UUID v4 strings using Node.js crypto.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static uuid({
count,
}: {
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/uuid',
            query: {
                'count': count,
            },
        });
    }

    /**
     * Wayback Machine Archive
     * Check if a URL is archived in the Wayback Machine.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wayback({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/wayback',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Website to Android APK Builder
     * Convert responsive websites into downloadable Android APKs or check build and queue statuses.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static webappCreator({
action,
url,
name,
packageName,
versionName,
versionCode,
iconUrl,
projectId,
wait,
}: {
action?: string,
url?: string,
name?: string,
packageName?: string,
versionName?: string,
versionCode?: number,
iconUrl?: string,
projectId?: string,
wait?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/webapp/creator',
            query: {
                'action': action,
                'url': url,
                'name': name,
                'package_name': packageName,
                'version_name': versionName,
                'version_code': versionCode,
                'icon_url': iconUrl,
                'project_id': projectId,
                'wait': wait,
            },
        });
    }

    /**
     * Website to Android APK Builder
     * Convert responsive websites into downloadable Android APKs or check build and queue statuses.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWebappCreator({
action,
url,
name,
packageName,
versionName,
versionCode,
iconUrl,
projectId,
wait,
}: {
action?: string,
url?: string,
name?: string,
packageName?: string,
versionName?: string,
versionCode?: number,
iconUrl?: string,
projectId?: string,
wait?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/developer/webapp/creator',
            query: {
                'action': action,
                'url': url,
                'name': name,
                'package_name': packageName,
                'version_name': versionName,
                'version_code': versionCode,
                'icon_url': iconUrl,
                'project_id': projectId,
                'wait': wait,
            },
        });
    }

    /**
     * Wikipedia Article Summary
     * Get a Wikipedia article summary by title.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wikipedia({
title,
lang,
}: {
title: string,
lang?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/wikipedia',
            query: {
                'title': title,
                'lang': lang,
            },
        });
    }

    /**
     * Wikipedia Search
     * Search Wikipedia articles by keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wikipediaSearch({
q,
lang,
limit,
}: {
q: string,
lang?: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/wikipedia/search',
            query: {
                'q': q,
                'lang': lang,
                'limit': limit,
            },
        });
    }

    /**
     * World Bank GDP Data
     * Returns most recent GDP data from the World Bank API. Use country code (e.g. id, us) or "all" for all countries.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static worldbankGdp({
country,
}: {
country?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/worldbank/gdp',
            query: {
                'country': country,
            },
        });
    }

    /**
     * World Statistics
     * Get economic data for a country (GDP, population, inflation).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static worldstats({
country,
}: {
country: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/developer/worldstats',
            query: {
                'country': country,
            },
        });
    }

}