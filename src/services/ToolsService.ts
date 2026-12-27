/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class ToolsService {

    /**
     * 2fa (all)
     * This endpoint provides robust Two-Factor Authentication (2FA) capabilities, ensuring an additional layer of security for user accounts and sensitive transactions. By generating and validating Time-based One-Time Passwords (TOTP), this module helps developers implement strong authentication mechanisms seamlessly. Designed for high availability and low latency, it mitigates unauthorized access risks while providing a smooth user experience. Whether you are integrating 2FA into a new application or upgrading existing security protocols, this highly scalable solution meets modern security standards, delivering reliable and instant verification for any platform or enterprise system.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fa({
secret,
}: {
secret: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/2fa',
            query: {
                'secret': secret,
            },
        });
    }

    /**
     * 2fa (all)
     * This endpoint provides robust Two-Factor Authentication (2FA) capabilities, ensuring an additional layer of security for user accounts and sensitive transactions. By generating and validating Time-based One-Time Passwords (TOTP), this module helps developers implement strong authentication mechanisms seamlessly. Designed for high availability and low latency, it mitigates unauthorized access risks while providing a smooth user experience. Whether you are integrating 2FA into a new application or upgrading existing security protocols, this highly scalable solution meets modern security standards, delivering reliable and instant verification for any platform or enterprise system.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post2Fa({
secret,
}: {
secret: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/2fa',
            query: {
                'secret': secret,
            },
        });
    }

    /**
     * 2fa/generate (all)
     * This endpoint provides robust Two-Factor Authentication (2FA) capabilities, ensuring an additional layer of security for user accounts and sensitive transactions. By generating and validating Time-based One-Time Passwords (TOTP), this module helps developers implement strong authentication mechanisms seamlessly. Designed for high availability and low latency, it mitigates unauthorized access risks while providing a smooth user experience. Whether you are integrating 2FA into a new application or upgrading existing security protocols, this highly scalable solution meets modern security standards, delivering reliable and instant verification for any platform or enterprise system.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static faGenerate({
account,
issuer,
}: {
account?: string,
issuer?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/2fa/generate',
            query: {
                'account': account,
                'issuer': issuer,
            },
        });
    }

    /**
     * 2fa/generate (all)
     * This endpoint provides robust Two-Factor Authentication (2FA) capabilities, ensuring an additional layer of security for user accounts and sensitive transactions. By generating and validating Time-based One-Time Passwords (TOTP), this module helps developers implement strong authentication mechanisms seamlessly. Designed for high availability and low latency, it mitigates unauthorized access risks while providing a smooth user experience. Whether you are integrating 2FA into a new application or upgrading existing security protocols, this highly scalable solution meets modern security standards, delivering reliable and instant verification for any platform or enterprise system.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post2FaGenerate({
account,
issuer,
}: {
account?: string,
issuer?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/2fa/generate',
            query: {
                'account': account,
                'issuer': issuer,
            },
        });
    }

    /**
     * Get http response from ai inspect
     * This critical cybersecurity endpoint conducts rapid, comprehensive safety assessments of any specified website URL, effectively identifying malicious domains, phishing threats, and known malware distributors. By continuously querying updated global threat intelligence databases, it provides an instant, highly reliable safety score to protect end-users from potential cyber-attacks. This API is indispensable for secure web browsers, automated link shorteners, and enterprise network security tools. Designed for ultra-fast, real-time threat detection, it proactively mitigates digital risks, ensuring a safe, trusted, and highly secure browsing experience for all users.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aiInspect({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ai-inspect',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Barcode Generator URL
     * Generate a barcode image URL for a given data string and barcode type.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static barcode({
data,
type,
}: {
data: string,
type?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/barcode',
            query: {
                'data': data,
                'type': type,
            },
        });
    }

    /**
     * Base64 Encoder/Decoder
     * Natively encodes or decodes text to/from Base64 format.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static base64({
text,
action,
}: {
text: string,
action?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/base64',
            query: {
                'text': text,
                'action': action,
            },
        });
    }

    /**
     * Base64 Encoder/Decoder
     * Natively encodes or decodes text to/from Base64 format.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBase64({
text,
action,
}: {
text: string,
action?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/base64',
            query: {
                'text': text,
                'action': action,
            },
        });
    }

    /**
     * Convert binary to text
     * This essential utility endpoint seamlessly converts binary code representations into readable human text strings. By parsing standard binary inputs and accurately decoding them back to their original ASCII or UTF-8 formats, it eliminates manual translation errors and accelerates debugging workflows. This tool is highly beneficial for developers, system administrators, and cybersecurity professionals who frequently analyze raw data streams, low-level system logs, or network packets. Built for speed and accuracy, it effortlessly handles continuous data transformations in both lightweight applications and complex data processing pipelines.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static binary2Text({
biner,
}: {
biner: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/binary2text',
            query: {
                'biner': biner,
            },
        });
    }

    /**
     * Blur (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blur({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/blur',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Blur (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBlur({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/blur',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Public Data Breach Database
     * Returns public data breaches, optionally filtered by domain.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static breachesList({
domain,
}: {
domain?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/breaches/list',
            query: {
                'domain': domain,
            },
        });
    }

    /**
     * Convert base64 buffer to text
     * Designed for optimal performance, this endpoint transforms base64 encoded buffer data into clear, human-readable text. It acts as a critical bridge between binary data storage and front-end text representation, ensuring seamless data serialization and deserialization. Software engineers and data analysts can leverage this utility to instantly decode API payloads, file system buffers, and encrypted message blocks. With its robust error handling and high-speed execution, this tool guarantees precise data recovery, enabling efficient backend communication and rapid troubleshooting in modern distributed systems and microservices.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static buffer2Text({
buffer,
}: {
buffer: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/buffer2text',
            query: {
                'buffer': buffer,
            },
        });
    }

    /**
     * Age Calculator
     * Calculate age from birthdate.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateAge({
birthdate,
}: {
birthdate: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/calculate/age',
            query: {
                'birthdate': birthdate,
            },
        });
    }

    /**
     * Business Days Calculator
     * Count the number of working days (Monday-Friday) between two dates.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateBusinessDays({
start,
end,
}: {
start: string,
end: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/calculate/business/days',
            query: {
                'start': start,
                'end': end,
            },
        });
    }

    /**
     * Days Until Date Countdown
     * Calculate days until a future date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateCountdown({
date,
}: {
date: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/calculate/countdown',
            query: {
                'date': date,
            },
        });
    }

    /**
     * GPS Distance Calculator
     * Calculate the great-circle distance between two GPS coordinates (Haversine formula).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateDistance({
lat1,
lon1,
lat2,
lon2,
}: {
lat1: number,
lon1: number,
lat2: number,
lon2: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/calculate/distance',
            query: {
                'lat1': lat1,
                'lon1': lon1,
                'lat2': lat2,
                'lon2': lon2,
            },
        });
    }

    /**
     * Typing Speed WPM Calculator
     * Calculate Words Per Minute based on characters typed and time taken.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateWpm({
characters,
seconds,
}: {
characters: number,
seconds: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/calculate/wpm',
            query: {
                'characters': characters,
                'seconds': seconds,
            },
        });
    }

    /**
     * Mendeteksi teks dibuat chatgpt v2
     * This sophisticated endpoint utilizes advanced machine learning algorithms to accurately detect AI-generated text, distinguishing between human-written content and machine-generated output. It analyzes linguistic patterns, perplexity, and syntax anomalies to provide a reliable probability score. Ideal for academic institutions, content moderators, and digital publishers, this tool helps maintain content authenticity and integrity. Designed to handle high volumes of text efficiently, it integrates seamlessly into existing editorial workflows, offering real-time analysis and robust reporting to combat academic dishonesty, spam, and unverified automated content across various platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgptDetector({
text,
language,
}: {
text: string,
/** Pilihan bahasa teks ('auto' untuk deteksi otomatis, atau kode bahasa manual seperti 'id', 'en', 'es', 'fr', 'pt', 'zh', 'ja', 'ko', 'de', 'hi', 'ms', 'fil', 'th'). Default: 'auto'. Jika deteksi gagal atau bahasa tidak ditemukan, otomatis fallback ke 'id'. **/
language?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/chatgpt/detector',
            query: {
                'text': text,
                'language': language,
            },
        });
    }

    /**
     * Arbitrary Base Converter
     * Convert a number from any base (2-36) to another base.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertBase({
value,
from,
to,
}: {
value: string,
from: number,
to: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/base',
            query: {
                'value': value,
                'from': from,
                'to': to,
            },
        });
    }

    /**
     * Binary/Decimal/Hex Converter
     * Convert numbers between decimal, binary, and hex.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertBinary({
value,
from,
to,
}: {
value: string,
from: string,
to: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/binary',
            query: {
                'value': value,
                'from': from,
                'to': to,
            },
        });
    }

    /**
     * Text to Braille Converter
     * Convert English letters into Unicode Braille characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertBraille({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/braille',
            query: {
                'text': text,
            },
        });
    }

    /**
     * CSV to JSON Converter
     * Convert raw CSV string data into a structured JSON array.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertCsvToJson({
csv,
}: {
csv: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/csv/to/json',
            query: {
                'csv': csv,
            },
        });
    }

    /**
     * Morse Code Translator
     * Translate standard text to Morse Code (or vice versa).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertMorseCode({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/morse/code',
            query: {
                'text': text,
            },
        });
    }

    /**
     * NATO Phonetic Alphabet
     * Translate a word into NATO phonetic alphabet (e.g. Alpha, Bravo, Charlie).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertNatoAlphabet({
word,
}: {
word: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/nato/alphabet',
            query: {
                'word': word,
            },
        });
    }

    /**
     * Roman Numeral Converter
     * Convert Arabic numbers (integer) to Roman numerals, or vice versa.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertRoman({
value,
}: {
value: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/roman',
            query: {
                'value': value,
            },
        });
    }

    /**
     * Shoe Size Converter (Men)
     * Convert mens shoe sizes internationally across US, UK, EU, and JP (CM) systems.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertShoeSize({
size,
system,
}: {
size: number,
system: 'US' | 'UK' | 'EU' | 'JP',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/shoe/size',
            query: {
                'size': size,
                'system': system,
            },
        });
    }

    /**
     * Text to Hex Converter
     * Convert human-readable text into Hexadecimal representation (or vice versa).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertTextHex({
data,
action,
}: {
data: string,
action?: 'encode' | 'decode',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/text/hex',
            query: {
                'data': data,
                'action': action,
            },
        });
    }

    /**
     * General Unit Converter
     * Convert lengths and weights.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convertUnit({
value,
from,
to,
}: {
value: number,
from: string,
to: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/convert/unit',
            query: {
                'value': value,
                'from': from,
                'to': to,
            },
        });
    }

    /**
     * Vigenère Cipher
     * Encrypt or decrypt text using the classical Vigenère polyalphabetic substitution cipher.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cryptoVigenere({
text,
key,
decrypt = false,
}: {
text: string,
key: string,
decrypt?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/crypto/vigenere',
            query: {
                'text': text,
                'key': key,
                'decrypt': decrypt,
            },
        });
    }

    /**
     * Vigenère Cipher
     * Encrypt or decrypt text using the classical Vigenère polyalphabetic substitution cipher.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCryptoVigenere({
text,
key,
decrypt = false,
}: {
text: string,
key: string,
decrypt?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/crypto/vigenere',
            query: {
                'text': text,
                'key': key,
                'decrypt': decrypt,
            },
        });
    }

    /**
     * Get weather data
     * This comprehensive meteorological endpoint provides highly accurate, real-time weather data and dynamic forecasts for any specified geographic location globally. By aggregating data from reliable atmospheric tracking systems, it delivers precise metrics on temperature, humidity, wind speeds, and precipitation probabilities. This robust API is absolutely essential for travel applications, agricultural planning systems, and smart home automation platforms. Engineered to provide consistently updated and reliable climatic insights, it empowers developers to build context-aware, highly intelligent applications that effectively respond to real-world environmental conditions and changing weather patterns.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cuaca({
city,
}: {
city: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/cuaca',
            query: {
                'city': city,
            },
        });
    }

    /**
     * Custom qr (all)
     * This highly efficient visual utility endpoint instantly generates precise, scannable Quick Response (QR) codes from standard text, web URLs, or complex data payloads. By leveraging robust encoding algorithms, it produces high-resolution graphical assets that flawlessly bridge the gap between digital content and the physical world. This API is indispensable for modern marketing campaigns, contactless payment systems, digital ticketing, and inventory tracking. Designed for instantaneous rendering and maximum scannability, it empowers developers to seamlessly integrate dynamic, highly reliable QR code generation into any modern application.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static customQr({
data,
logo,
}: {
data: string,
logo: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/custom-qr',
            query: {
                'data': data,
                'logo': logo,
            },
        });
    }

    /**
     * Custom qr (all)
     * This highly efficient visual utility endpoint instantly generates precise, scannable Quick Response (QR) codes from standard text, web URLs, or complex data payloads. By leveraging robust encoding algorithms, it produces high-resolution graphical assets that flawlessly bridge the gap between digital content and the physical world. This API is indispensable for modern marketing campaigns, contactless payment systems, digital ticketing, and inventory tracking. Designed for instantaneous rendering and maximum scannability, it empowers developers to seamlessly integrate dynamic, highly reliable QR code generation into any modern application.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCustomQr({
data,
logo,
}: {
data: string,
logo: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/custom-qr',
            query: {
                'data': data,
                'logo': logo,
            },
        });
    }

    /**
     * Latest CVE Vulnerabilities
     * Returns the most recent CVE vulnerabilities from the NVD database.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cveLatest({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/cve/latest',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * Decrypt text with key
     * This highly secure endpoint provides advanced text decryption capabilities, allowing users to safely retrieve original plaintext from encrypted messages using a specified cryptographic key. Built upon industry-standard encryption protocols, it ensures that sensitive communications, confidential user data, and proprietary information remain fully protected during transit and rest. Ideal for integration into secure messaging applications, enterprise data vaults, and compliance-driven platforms, this module guarantees rapid decryption with minimal overhead, maintaining absolute data privacy and robust security against unauthorized interception or malicious data breaches.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static decryptText({
text,
key,
}: {
text: string,
key: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/decrypt-text',
            query: {
                'text': text,
                'key': key,
            },
        });
    }

    /**
     * Disposable Email Detector
     * Detects if an email address belongs to a known temporary/throwaway email provider. Useful for fraud prevention.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static disposableEmail({
email,
}: {
email: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/disposable/email',
            query: {
                'email': email,
            },
        });
    }

    /**
     * Disposable Email Detector
     * Detects if an email address belongs to a known temporary/throwaway email provider. Useful for fraud prevention.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDisposableEmail({
email,
}: {
email: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/disposable/email',
            query: {
                'email': email,
            },
        });
    }

    /**
     * DNS Records Analyzer
     * Performs a comprehensive DNS lookup to retrieve A, AAAA, MX, TXT, and NS records for a target domain (using Google DoH). Excellent for infrastructure mapping.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dnsLookup({
domain,
type,
}: {
domain: string,
type?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/dns/lookup',
            query: {
                'domain': domain,
                'type': type,
            },
        });
    }

    /**
     * DNS Records Analyzer
     * Performs a comprehensive DNS lookup to retrieve A, AAAA, MX, TXT, and NS records for a target domain (using Google DoH). Excellent for infrastructure mapping.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDnsLookup({
domain,
type,
}: {
domain: string,
type?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/dns/lookup',
            query: {
                'domain': domain,
                'type': type,
            },
        });
    }

    /**
     * Domain Availability & WHOIS
     * Checks domain availability and WHOIS ownership information.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static domaininfo({
domain,
}: {
domain: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/domaininfo',
            query: {
                'domain': domain,
            },
        });
    }

    /**
     * Domain Availability & WHOIS
     * Checks domain availability and WHOIS ownership information.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDomaininfo({
domain,
}: {
domain: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/domaininfo',
            query: {
                'domain': domain,
            },
        });
    }

    /**
     * Disposable Email Detector
     * Validate an email address and check if it is a disposable/temporary email.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static emailValidate({
email,
}: {
email: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/email/validate',
            query: {
                'email': email,
            },
        });
    }

    /**
     * Emojimix (all)
     * This highly engaging utility endpoint allows developers to dynamically blend two separate emojis into a single, cohesive custom emoji image. Leveraging advanced graphical compositing techniques, it generates unique, high-quality visual assets that enhance user engagement and personalize digital interactions. Perfect for social media platforms, chat applications, and interactive community forums, this API delivers instant creative combinations. It provides an intuitive and seamless way to enrich digital communication, ensuring that users have access to expressive, fun, and highly customized visual elements with virtually zero latency.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static emojimix({
emoji1,
emoji2,
}: {
emoji1: string,
emoji2?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/emojimix',
            query: {
                'emoji1': emoji1,
                'emoji2': emoji2,
            },
        });
    }

    /**
     * Emojimix (all)
     * This highly engaging utility endpoint allows developers to dynamically blend two separate emojis into a single, cohesive custom emoji image. Leveraging advanced graphical compositing techniques, it generates unique, high-quality visual assets that enhance user engagement and personalize digital interactions. Perfect for social media platforms, chat applications, and interactive community forums, this API delivers instant creative combinations. It provides an intuitive and seamless way to enrich digital communication, ensuring that users have access to expressive, fun, and highly customized visual elements with virtually zero latency.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postEmojimix({
emoji1,
emoji2,
}: {
emoji1: string,
emoji2?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/emojimix',
            query: {
                'emoji1': emoji1,
                'emoji2': emoji2,
            },
        });
    }

    /**
     * Jsfuck encoder
     * This advanced security endpoint provides JSFuck obfuscation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static encodeJsfuck({
code,
requestBody,
}: {
code?: string,
requestBody?: {
code: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/encode-jsfuck',
            query: {
                'code': code,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Encrypt text with key
     * This powerful endpoint delivers robust text encryption functionalities, enabling developers to securely scramble plaintext data using strong, industry-standard cryptographic algorithms and custom keys. It is meticulously designed to safeguard sensitive information such as passwords, personal identification details, and private communications against unauthorized access and potential data leaks. Perfect for integration into highly secure enterprise systems, financial applications, and secure messaging platforms, this module guarantees maximum data confidentiality, ensuring that all transmitted or stored information remains completely impenetrable to external threats and malicious actors.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static encryptText({
text,
key,
}: {
text: string,
key: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/encrypt-text',
            query: {
                'text': text,
                'key': key,
            },
        });
    }

    /**
     * External content duckduckgo image
     * This unique networking endpoint functions as a specialized proxy fetcher, cleverly utilizing Google Translate's infrastructure to bypass regional restrictions and retrieve web content anonymously. It provides developers with a highly resilient method for accessing blocked resources, scraping web data, and testing global application accessibility without requiring complex VPN setups. Designed for high availability and creative networking solutions, this API ensures rapid data retrieval and robust connection stability, making it an invaluable asset for specialized web research, automated data aggregation, and unrestricted digital exploration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static externalContent({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/external-content',
            query: {
                'url': url,
            },
        });
    }

    /**
     * External content weserv image
     * This unique networking endpoint functions as a specialized proxy fetcher, cleverly utilizing Google Translate's infrastructure to bypass regional restrictions and retrieve web content anonymously. It provides developers with a highly resilient method for accessing blocked resources, scraping web data, and testing global application accessibility without requiring complex VPN setups. Designed for high availability and creative networking solutions, this API ensures rapid data retrieval and robust connection stability, making it an invaluable asset for specialized web research, automated data aggregation, and unrestricted digital exploration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static externalContent2({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/external-content2',
            query: {
                'url': url,
            },
        });
    }

    /**
     * External content cors proxy image
     * This unique networking endpoint functions as a specialized proxy fetcher, cleverly utilizing Google Translate's infrastructure to bypass regional restrictions and retrieve web content anonymously. It provides developers with a highly resilient method for accessing blocked resources, scraping web data, and testing global application accessibility without requiring complex VPN setups. Designed for high availability and creative networking solutions, this API ensures rapid data retrieval and robust connection stability, making it an invaluable asset for specialized web research, automated data aggregation, and unrestricted digital exploration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static externalContent3({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/external-content3',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Mendeteksi wajah dalam gambar
     * Utilizing state-of-the-art computer vision technology, this sophisticated endpoint accurately detects and maps human faces within uploaded digital images. It swiftly analyzes visual data to identify facial landmarks, orientations, and quantities with remarkable precision, even in complex or crowded environments. This highly reliable tool is indispensable for applications involving biometric security, automated photo tagging, demographic analysis, and interactive media filters. Engineered to process high-resolution images rapidly, it empowers developers to build intelligent, visually-aware applications that enhance user experiences and streamline automated image moderation workflows.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static facedetector({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/facedetector',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Math CAPTCHA Generator
     * Generate a random math equation along with its solution for bot protection.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static generateMathCaptcha({
difficulty,
}: {
difficulty?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/generate/math/captcha',
            query: {
                'difficulty': difficulty,
            },
        });
    }

    /**
     * Generator.email Disposable Temporary Email Service
     * Generate temporary disposable email addresses, check inbox for verification codes, and read full emails via generator.email.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static generatorEmail({
action,
email,
id,
}: {
action?: 'new' | 'inbox' | 'read',
email?: string,
id?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/generator/email',
            query: {
                'action': action,
                'email': email,
                'id': id,
            },
        });
    }

    /**
     * Generator.email Disposable Temporary Email Service
     * Generate temporary disposable email addresses, check inbox for verification codes, and read full emails via generator.email.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGeneratorEmail({
action,
email,
id,
}: {
action?: 'new' | 'inbox' | 'read',
email?: string,
id?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/generator/email',
            query: {
                'action': action,
                'email': email,
                'id': id,
            },
        });
    }

    /**
     * IP Geolocation & ASN Intelligence
     * Lookup geolocation, country flag, coordinates, ISP, ASN, and timezone for any IPv4/IPv6 address or caller IP.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geoip({
ip,
}: {
ip?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/geoip',
            query: {
                'ip': ip,
            },
        });
    }

    /**
     * Get http response headers
     * This critical cybersecurity endpoint conducts rapid, comprehensive safety assessments of any specified website URL, effectively identifying malicious domains, phishing threats, and known malware distributors. By continuously querying updated global threat intelligence databases, it provides an instant, highly reliable safety score to protect end-users from potential cyber-attacks. This API is indispensable for secure web browsers, automated link shorteners, and enterprise network security tools. Designed for ultra-fast, real-time threat detection, it proactively mitigates digital risks, ensuring a safe, trusted, and highly secure browsing experience for all users.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static getHeaders({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/get-headers',
            query: {
                'url': url,
            },
        });
    }

    /**
     * GitHub Profile Stalker (Web Scraping)
     * Fetch detailed public GitHub user profile metrics, repositories count, bio, and social links via direct web scraping.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubStalkWeb({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/github/stalk/web',
            query: {
                'username': username,
            },
        });
    }

    /**
     * String Hash Generator
     * Encrypts/Hashes a string into MD5, SHA-1, SHA-256, or SHA-512 algorithms. Useful for data integrity checks.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hashGenerator({
text,
algorithm,
}: {
text: string,
algorithm?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/hash/generator',
            query: {
                'text': text,
                'algorithm': algorithm,
            },
        });
    }

    /**
     * String Hash Generator
     * Encrypts/Hashes a string into MD5, SHA-1, SHA-256, or SHA-512 algorithms. Useful for data integrity checks.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postHashGenerator({
text,
algorithm,
}: {
text: string,
algorithm?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/hash/generator',
            query: {
                'text': text,
                'algorithm': algorithm,
            },
        });
    }

    /**
     * Hd (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hd({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/hd',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Hd (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postHd({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/hd',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Identity Decoder (NIK & NIP)
     * Extract birth date, gender, and metadata from Indonesian NIK (16 digits) or NIP PNS (18 digits).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static identityDecode({
number,
}: {
number: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/identity/decode',
            query: {
                'number': number,
            },
        });
    }

    /**
     * Identity Decoder (NIK & NIP)
     * Extract birth date, gender, and metadata from Indonesian NIK (16 digits) or NIP PNS (18 digits).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postIdentityDecode({
number,
}: {
number: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/identity/decode',
            query: {
                'number': number,
            },
        });
    }

    /**
     * Indonesian Fake Identity
     * Generate a realistic but fake Indonesian identity including NIK and NPWP.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static identityIndonesia({
gender = 'random',
}: {
gender?: 'male' | 'female' | 'random',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/identity/indonesia',
            query: {
                'gender': gender,
            },
        });
    }

    /**
     * Konversi gambar menjadi ansi
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static image2Ansi({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/image2ansi',
            query: {
                'url': url,
            },
        });
    }

    /**
     * IMEI Luhn Checksum & TAC Device Analyzer
     * Validate 15-digit IMEI with standard Luhn algorithm, decode TAC, Reporting Body Identifier, and structure.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static imeiInfo({
imei,
}: {
imei: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/imei-info',
            query: {
                'imei': imei,
            },
        });
    }

    /**
     * Resolve domain to ip
     * This critical cybersecurity endpoint conducts rapid, comprehensive safety assessments of any specified website URL, effectively identifying malicious domains, phishing threats, and known malware distributors. By continuously querying updated global threat intelligence databases, it provides an instant, highly reliable safety score to protect end-users from potential cyber-attacks. This API is indispensable for secure web browsers, automated link shorteners, and enterprise network security tools. Designed for ultra-fast, real-time threat detection, it proactively mitigates digital risks, ensuring a safe, trusted, and highly secure browsing experience for all users.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ipUrl({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ip-url',
            query: {
                'url': url,
            },
        });
    }

    /**
     * IP Threat & VPN Scanner
     * Analyzes an IP address to determine its geographical location, ISP, and detects if it belongs to a known VPN, Proxy, or Datacenter (Hosting) network.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ipScanner({
ip,
}: {
ip: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ip/scanner',
            query: {
                'ip': ip,
            },
        });
    }

    /**
     * IP Threat & VPN Scanner
     * Analyzes an IP address to determine its geographical location, ISP, and detects if it belongs to a known VPN, Proxy, or Datacenter (Hosting) network.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postIpScanner({
ip,
}: {
ip: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/ip/scanner',
            query: {
                'ip': ip,
            },
        });
    }

    /**
     * IP Track & Intelligence
     * Track IP address or domain name to obtain detailed geolocation, coordinates, reverse DNS, ISP, ASN, timezone, and proxy/VPN/hosting detection in JSON and formatted text.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ipTrack({
target,
}: {
target: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ip/track',
            query: {
                'target': target,
            },
        });
    }

    /**
     * IP Track & Intelligence
     * Track IP address or domain name to obtain detailed geolocation, coordinates, reverse DNS, ISP, ASN, timezone, and proxy/VPN/hosting detection in JSON and formatted text.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postIpTrack({
target,
}: {
target: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/ip/track',
            query: {
                'target': target,
            },
        });
    }

    /**
     * IP Info & Trace
     * Get server IP address and network details via Cloudflare trace.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ipinfo(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ipinfo',
        });
    }

    /**
     * My Public IP
     * Get the server public IP address.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ipinfoMyip(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ipinfo/myip',
        });
    }

    /**
     * Julzaexce Temporary Email
     * Create temporary email addresses or fetch incoming inbox messages via JulTempMail API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jultempmail({
action,
token,
}: {
action?: string,
token?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/jultempmail',
            query: {
                'action': action,
                'token': token,
            },
        });
    }

    /**
     * Cari kode pos indonesia
     * This highly efficient geographic utility endpoint enables users to quickly search and retrieve accurate postal codes (kode pos) across all regions of Indonesia. By seamlessly querying a comprehensively updated database, it ensures precise location mapping and streamlined logistics operations. This API is critically important for e-commerce platforms, delivery tracking systems, and user registration forms that require rigorous address validation. Engineered for low-latency responses, it significantly reduces manual data entry errors, optimizes shipping routes, and enhances overall customer satisfaction through reliable and instant location verification.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kodepos({
form,
}: {
form: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/kodepos',
            query: {
                'form': form,
            },
        });
    }

    /**
     * Kua.lat URL Shortener
     * Shorten any valid HTTP/HTTPS URL using the Kua.lat shortening service.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kualat({
url,
}: {
/** Target URL to shorten **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/kualat',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Kua.lat URL Shortener
     * Shorten any valid HTTP/HTTPS URL using the Kua.lat shortening service.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postKualat({
url,
requestBody,
}: {
/** Target URL to shorten **/
url: string,
requestBody?: {
url?: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/kualat',
            query: {
                'url': url,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * CC Mathematical Validator (Luhn)
     * Mathematically validates a credit card number structure using the Luhn Algorithm. Does NOT check live status, purely for syntax validation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static luhnValidator({
cc,
}: {
cc: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/luhn/validator',
            query: {
                'cc': cc,
            },
        });
    }

    /**
     * CC Mathematical Validator (Luhn)
     * Mathematically validates a credit card number structure using the Luhn Algorithm. Does NOT check live status, purely for syntax validation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLuhnValidator({
cc,
}: {
cc: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/luhn/validator',
            query: {
                'cc': cc,
            },
        });
    }

    /**
     * MAC Address Vendor Lookup
     * Identifies the manufacturer or hardware vendor of a network device based on its MAC address (OUI).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static macLookup({
mac,
}: {
mac: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mac/lookup',
            query: {
                'mac': mac,
            },
        });
    }

    /**
     * MAC Address Vendor Lookup
     * Identifies the manufacturer or hardware vendor of a network device based on its MAC address (OUI).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMacLookup({
mac,
}: {
mac: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/mac/lookup',
            query: {
                'mac': mac,
            },
        });
    }

    /**
     * Emailnator - Delete Message
     * Delete a specific message by its ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mailDelete({
messageId,
}: {
messageId: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mail/delete',
            query: {
                'messageId': messageId,
            },
        });
    }

    /**
     * Emailnator - Delete Message
     * Delete a specific message by its ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMailDelete({
messageId,
}: {
messageId: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/mail/delete',
            query: {
                'messageId': messageId,
            },
        });
    }

    /**
     * Emailnator - Extend Email
     * Extend the lifetime of a temporary email address.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mailExtend({
email,
}: {
email: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mail/extend',
            query: {
                'email': email,
            },
        });
    }

    /**
     * Emailnator - Extend Email
     * Extend the lifetime of a temporary email address.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMailExtend({
email,
}: {
email: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/mail/extend',
            query: {
                'email': email,
            },
        });
    }

    /**
     * Emailnator - Generate
     * Generate temporary email address(es).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mailGenerate({
types,
count,
}: {
types?: string,
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mail/generate',
            query: {
                'types': types,
                'count': count,
            },
        });
    }

    /**
     * Emailnator - Generate
     * Generate temporary email address(es).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMailGenerate({
types,
count,
}: {
types?: string,
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/mail/generate',
            query: {
                'types': types,
                'count': count,
            },
        });
    }

    /**
     * Emailnator - Message List
     * Get inbox messages for an email address.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mailList({
email,
limit = 20,
}: {
email: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mail/list',
            query: {
                'email': email,
                'limit': limit,
            },
        });
    }

    /**
     * Emailnator - Message List
     * Get inbox messages for an email address.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMailList({
email,
limit = 20,
}: {
email: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/mail/list',
            query: {
                'email': email,
                'limit': limit,
            },
        });
    }

    /**
     * Emailnator - Read Message
     * Read a specific message by its ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mailRead({
messageId,
}: {
messageId: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mail/read',
            query: {
                'messageId': messageId,
            },
        });
    }

    /**
     * Emailnator - Read Message
     * Read a specific message by its ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMailRead({
messageId,
}: {
messageId: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/mail/read',
            query: {
                'messageId': messageId,
            },
        });
    }

    /**
     * Emailnator - Wait for OTP
     * Wait for a new message and automatically extract OTP/Verification Code.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mailWait({
email,
maxWait = 5,
filter,
}: {
email: string,
maxWait?: number,
filter?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mail/wait',
            query: {
                'email': email,
                'maxWait': maxWait,
                'filter': filter,
            },
        });
    }

    /**
     * Emailnator - Wait for OTP
     * Wait for a new message and automatically extract OTP/Verification Code.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMailWait({
email,
maxWait = 5,
filter,
}: {
email: string,
maxWait?: number,
filter?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/mail/wait',
            query: {
                'email': email,
                'maxWait': maxWait,
                'filter': filter,
            },
        });
    }

    /**
     * Create Mail.tm Account
     * Create a random disposable temporary mailbox and authorization token on Mail.tm.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mailtmCreate(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mailtm/create',
        });
    }

    /**
     * Get Mail.tm Inbox Messages
     * Fetch messages and verification codes received by a Mail.tm temporary mailbox.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mailtmInbox({
token,
}: {
token: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mailtm/inbox',
            query: {
                'token': token,
            },
        });
    }

    /**
     * Cryptographically Random Numbers
     * Generates cryptographically secure random integers using Node.js crypto.randomInt.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mathRandom({
min,
max,
count,
}: {
min?: number,
max?: number,
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/math/random',
            query: {
                'min': min,
                'max': max,
                'count': count,
            },
        });
    }

    /**
     * Web media sniffer for video streams, audio, and images
     * Inspects and extracts embedded video streams (HLS/m3u8, MP4), audio tracks, and high-resolution OpenGraph images from any target webpage URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mediaSniffer({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/media/sniffer',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Web media sniffer for video streams, audio, and images
     * Inspects and extracts embedded video streams (HLS/m3u8, MP4), audio tracks, and high-resolution OpenGraph images from any target webpage URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMediaSniffer({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/media/sniffer',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Metube Video Summarizer
     * Process and summarize YouTube videos using Metube.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metube({
url,
language,
}: {
url: string,
language?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/metube',
            query: {
                'url': url,
                'language': language,
            },
        });
    }

    /**
     * Metube Video Summarizer (POST)
     * Process and summarize YouTube videos using Metube via POST.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetube({
requestBody,
}: {
requestBody: {
url?: string;
language?: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/metube',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * URL Metadata Extractor
     * Extract title, description, image, and metadata from any URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static microlink({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/microlink',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Mirror (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mirror({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/mirror',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Mirror (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMirror({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/mirror',
            query: {
                'url': url,
            },
        });
    }

    /**
     * My Public IP Address
     * Returns the public IP address of the requester via ipify.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static myip(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/myip',
        });
    }

    /**
     * Name Prediction
     * Predict age, gender, and nationality from a first name using Agify, Genderize, and Nationalize APIs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nameguess({
name,
type,
}: {
name: string,
type?: 'all' | 'age' | 'gender' | 'nationality',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/nameguess',
            query: {
                'name': name,
                'type': type,
            },
        });
    }

    /**
     * IP Range Calculator
     * Calculate IP range details from CIDR notation: network address, broadcast, subnet mask, usable hosts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static networkIpRange({
cidr,
}: {
cidr: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/network/ip/range',
            query: {
                'cidr': cidr,
            },
        });
    }

    /**
     * MAC Address Vendor
     * Look up the manufacturer/company of a device by its MAC address.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static networkMacvendor({
mac,
}: {
mac: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/network/macvendor',
            query: {
                'mac': mac,
            },
        });
    }

    /**
     * Subnet Calculator
     * Calculate IP subnets, network addresses, broadcasts, and assignable ranges.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static networkSubnet({
ip,
mask,
}: {
ip: string,
mask: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/network/subnet',
            query: {
                'ip': ip,
                'mask': mask,
            },
        });
    }

    /**
     * Submit ngl message
     * This streamlined endpoint facilitates the seamless submission of anonymous messages to the popular NGL platform. By handling the complex underlying network requests and payload formatting, it empowers developers to integrate anonymous feedback loops, Q&A features, and interactive social interactions directly into their own custom applications. Built for rapid execution and high reliability, this API bypasses standard implementation hurdles, ensuring that user privacy is maintained while delivering messages instantly. It is highly optimized for modern social apps aiming to boost user engagement and spontaneous interactions.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ngl({
link,
text,
}: {
link: string,
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ngl',
            query: {
                'link': link,
                'text': text,
            },
        });
    }

    /**
     * Cek & parse nik indonesia
     * This specialized demographic endpoint accurately parses and validates the Indonesian National Identity Number (NIK), extracting vital information such as birth date, gender, and regional origin.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nikChecker({
nik,
}: {
nik: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/nik-checker',
            query: {
                'nik': nik,
            },
        });
    }

    /**
     * Tools npm packages
     * This indispensable developer utility endpoint seamlessly queries the global NPM registry to fetch comprehensive metadata, version history, and dependency information for any specified Node.js package. It significantly accelerates the software development lifecycle by enabling automated package auditing, dependency tracking, and dynamic library discovery directly from external applications. Ideal for integration into CI/CD pipelines, integrated development environments, and technical analytics dashboards, this API delivers real-time, highly accurate package statistics, empowering developers to make informed architectural decisions and maintain secure, up-to-date software ecosystems.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static npm({
_package,
}: {
_package: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/npm',
            query: {
                'package': _package,
            },
        });
    }

    /**
     * Nudity detection from image
     * This highly critical content moderation endpoint employs advanced machine learning models to detect explicit or Not Safe For Work (NSFW) content within digital images. By automatically analyzing visual elements for nudity, it provides a reliable safety score to prevent the distribution of inappropriate material. This robust API is essential for social media networks, public forums, and digital communities that enforce strict community guidelines. Engineered for high-speed, real-time processing, it drastically reduces the burden of manual moderation, ensuring a safe, compliant, and family-friendly digital environment.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nudity({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/nudity',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Javascript obfuscator
     * This advanced security endpoint provides powerful JavaScript code obfuscation, effectively transforming readable source code into highly complex, unreadable formats without altering its original functionality.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static obfuscator({
code,
requestBody,
}: {
code?: string,
requestBody?: {
code: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/obfuscator',
            query: {
                'code': code,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ocr from image
     * This intelligent Optical Character Recognition (OCR) endpoint efficiently extracts human-readable text from uploaded images and scanned documents. Leveraging advanced computer vision and machine learning techniques, it accurately recognizes a wide variety of fonts and handwriting styles, converting static images into fully editable and searchable digital text. This powerful API is highly beneficial for data digitization projects, automated receipt processing, and document management systems. Built to deliver exceptionally high accuracy and speed, it streamlines administrative workflows and unlocks hidden value from unstructured visual data.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ocr({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ocr',
            query: {
                'url': url,
            },
        });
    }

    /**
     * OneSearch AI
     * Deep search for a person using AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static onesearch({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/onesearch',
            query: {
                'name': name,
            },
        });
    }

    /**
     * OneSearch AI
     * Deep search for a person using AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postOnesearch({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/onesearch',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Base64 eval packer
     * This advanced security endpoint provides base64 code packing.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static packerBase64({
code,
requestBody,
}: {
code?: string,
requestBody?: {
code: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/packer-base64',
            query: {
                'code': code,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Secure Password Generator
     * Generates cryptographically secure, random passwords using the native Node.js crypto library.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static passwordGenerator({
length,
symbols,
}: {
length?: number,
symbols?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/password/generator',
            query: {
                'length': length,
                'symbols': symbols,
            },
        });
    }

    /**
     * Secure Password Generator
     * Generates cryptographically secure, random passwords using the native Node.js crypto library.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPasswordGenerator({
length,
symbols,
}: {
length?: number,
symbols?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/password/generator',
            query: {
                'length': length,
                'symbols': symbols,
            },
        });
    }

    /**
     * Password Strength & Leak Checker
     * Analyzes password strength, estimates brute-force crack time, and checks if the password has been exposed in data breaches (via HaveIBeenPwned API).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static passwordStrength({
password,
}: {
password: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/password/strength',
            query: {
                'password': password,
            },
        });
    }

    /**
     * Password Strength & Leak Checker
     * Analyzes password strength, estimates brute-force crack time, and checks if the password has been exposed in data breaches (via HaveIBeenPwned API).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPasswordStrength({
password,
}: {
password: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/password/strength',
            query: {
                'password': password,
            },
        });
    }

    /**
     * Generate pdf from url
     * This robust web utility endpoint instantly generates high-quality visual screenshots of any specified website URL. By utilizing a headless browser environment, it accurately captures complex web layouts, dynamic JavaScript elements, and modern CSS styles exactly as a real user would see them. This API is critically important for web archiving services, automated visual regression testing, and dynamic link preview generation. Designed for maximum reliability and speed, it effortlessly handles modern web technologies, providing developers with flawless visual snapshots to enhance monitoring and digital reporting.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pdf({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/pdf',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Find synonyms or equivalent words
     * This comprehensive linguistic endpoint offers precise identification of root words (kata dasar) and discovers synonyms or equivalent terminologies within the Indonesian language. Utilizing a robust lexical database and advanced natural language processing algorithms, it significantly enhances search engine optimizations, text analytics, and educational applications. By accurately stripping affixes and providing meaningful semantic matches, this tool enables developers to build highly intelligent chat bots, content summarizers, and automated editorial tools, delivering superior linguistic accuracy and a deeper understanding of complex text structures.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static persamaanKata({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/persamaan-kata',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Pixel (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pixel({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/pixel',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Pixel (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPixel({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/pixel',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Predict Age by Name
     * Predict the age of a person based on their name using the Agify API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static predictAge({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/predict/age',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Predict Gender by Name
     * Predict a person's gender and probability based on their first name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static predictGender({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/predict/gender',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Predict Nationality by Name
     * Predict a person's nationality (country code) and probability based on their first name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static predictNationality({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/predict/nationality',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Proxy fetch via google translate
     * This unique networking endpoint functions as a specialized proxy fetcher, cleverly utilizing Google Translate's infrastructure to bypass regional restrictions and retrieve web content anonymously. It provides developers with a highly resilient method for accessing blocked resources, scraping web data, and testing global application accessibility without requiring complex VPN setups. Designed for high availability and creative networking solutions, this API ensures rapid data retrieval and robust connection stability, making it an invaluable asset for specialized web research, automated data aggregation, and unrestricted digital exploration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static proxy({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/proxy',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Proxy fetch via all origin
     * This unique networking endpoint functions as a specialized proxy fetcher, cleverly utilizing Google Translate's infrastructure to bypass regional restrictions and retrieve web content anonymously. It provides developers with a highly resilient method for accessing blocked resources, scraping web data, and testing global application accessibility without requiring complex VPN setups. Designed for high availability and creative networking solutions, this API ensures rapid data retrieval and robust connection stability, making it an invaluable asset for specialized web research, automated data aggregation, and unrestricted digital exploration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static proxy2({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/proxy2',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Proxy fetch via sf converter
     * This unique networking endpoint functions as a specialized proxy fetcher, cleverly utilizing Google Translate's infrastructure to bypass regional restrictions and retrieve web content anonymously. It provides developers with a highly resilient method for accessing blocked resources, scraping web data, and testing global application accessibility without requiring complex VPN setups. Designed for high availability and creative networking solutions, this API ensures rapid data retrieval and robust connection stability, making it an invaluable asset for specialized web research, automated data aggregation, and unrestricted digital exploration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static proxy3({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/proxy3',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Proxy fetch via huggingface
     * This unique networking endpoint functions as a specialized proxy fetcher, cleverly utilizing Google Translate's infrastructure to bypass regional restrictions and retrieve web content anonymously. It provides developers with a highly resilient method for accessing blocked resources, scraping web data, and testing global application accessibility without requiring complex VPN setups. Designed for high availability and creative networking solutions, this API ensures rapid data retrieval and robust connection stability, making it an invaluable asset for specialized web research, automated data aggregation, and unrestricted digital exploration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static proxy4({
url,
get,
}: {
url: string,
get: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/proxy4',
            query: {
                'url': url,
                'get': get,
            },
        });
    }

    /**
     * Proxy fetch via clgt
     * This unique networking endpoint functions as a specialized proxy fetcher, cleverly utilizing Google Translate's infrastructure to bypass regional restrictions and retrieve web content anonymously. It provides developers with a highly resilient method for accessing blocked resources, scraping web data, and testing global application accessibility without requiring complex VPN setups. Designed for high availability and creative networking solutions, this API ensures rapid data retrieval and robust connection stability, making it an invaluable asset for specialized web research, automated data aggregation, and unrestricted digital exploration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static proxy5({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/proxy5',
            query: {
                'url': url,
            },
        });
    }

    /**
     * List Public APIs
     * Fetch and filter the public-apis list from GitHub. Filter by auth, https, cors, or category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static publicApi({
auth,
https,
cors,
category,
}: {
auth?: 'No' | 'apiKey' | 'OAuth' | 'X-Mashape-Key',
https?: 'Yes' | 'No',
cors?: 'Yes' | 'No' | 'Unknown',
category?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/public/api',
            query: {
                'auth': auth,
                'https': https,
                'cors': cors,
                'category': category,
            },
        });
    }

    /**
     * List Public API Categories
     * Get all available categories from the public-apis GitHub list.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static publicApiCategories(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/public/api/categories',
        });
    }

    /**
     * Profanity Filter
     * Filter profanity and obscenity from text.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static purgomalum({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/purgomalum',
            query: {
                'text': text,
            },
        });
    }

    /**
     * QR to Text
     * This API endpoint allows you to extract text from a QR code provided as an image URL. It is useful for quickly decoding QR codes without needing a dedicated scanner. Simply provide the URL of an image containing a QR code, and the API will return the embedded text. This can be used in various applications, such as integrating QR code scanning into web applications, automating data extraction from QR codes, or verifying QR code content programmatically. The API supports standard image formats where QR codes are typically found.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qr2Text({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/qr2text',
            query: {
                'url': url,
            },
        });
    }

    /**
     * QR to Text (POST)
     * This API endpoint allows you to extract text from a QR code provided as an image URL in the request body. It is useful for quickly decoding QR codes without needing a dedicated scanner. Simply provide the URL of an image containing a QR code, and the API will return the embedded text. This can be used in various applications, such as integrating QR code scanning into web applications, automating data extraction from QR codes, or verifying QR code content programmatically. The API supports standard image formats where QR codes are typically found.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postQr2Text({
requestBody,
}: {
requestBody: {
url: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/qr2text',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * QR Code Generator
     * Generate a QR code image from any text or URL. Returns the image directly or its URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qrcode({
data,
size,
format,
color,
bgcolor,
redirect,
}: {
data: string,
size?: string,
format?: 'png' | 'svg' | 'eps' | 'gif',
color?: string,
bgcolor?: string,
redirect?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/qrcode',
            query: {
                'data': data,
                'size': size,
                'format': format,
                'color': color,
                'bgcolor': bgcolor,
                'redirect': redirect,
            },
        });
    }

    /**
     * Advanced QR Code Generator
     * Generate a customizable QR code URL with configurable size, foreground and background colors.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qrcodeAdvanced({
data,
size,
bgcolor,
color,
}: {
data: string,
size?: number,
bgcolor?: string,
color?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/qrcode/advanced',
            query: {
                'data': data,
                'size': size,
                'bgcolor': bgcolor,
                'color': color,
            },
        });
    }

    /**
     * Konversi text ke ansi rainbow
     * This highly creative utility endpoint dynamically transforms standard text strings into visually striking ANSI rainbow colored outputs. By algorithmically applying a spectrum of ANSI escape codes, it breathes life into mundane terminal interfaces and command-line applications. This tool is highly sought after by system administrators and tool developers looking to enhance the aesthetic appeal of server logs, CLI tools, and automated system alerts. Engineered for seamless integration, it provides an instant, zero-latency aesthetic upgrade, making command-line interactions significantly more engaging and visually distinct.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rainbowText({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/rainbow-text',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Recolor (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static recolor({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/recolor',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Recolor (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRecolor({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/recolor',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Remini (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static remini({
url,
}: {
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/remini',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Remini (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRemini({
url,
}: {
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/remini',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Remove wm (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static removeWm({
url,
}: {
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/remove-wm',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Remove wm (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRemoveWm({
url,
}: {
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/remove-wm',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Rotate (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rotate({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/rotate',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Rotate (all)
     * This versatile image processing endpoint provides an extensive array of manipulation tools, including mirroring, resizing, and dynamic visual filtering. It enables developers to perform rapid, high-quality graphical transformations on demand, drastically reducing the need for heavy client-side processing. Ideal for digital media platforms, content management systems, and social networking applications, this API guarantees consistent image output optimized for web delivery. Built with scalability and performance in mind, it seamlessly handles high-volume image requests, ensuring fast load times and an enhanced, visually engaging user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRotate({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/rotate',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Check website safety
     * This critical cybersecurity endpoint conducts rapid, comprehensive safety assessments of any specified website URL, effectively identifying malicious domains, phishing threats, and known malware distributors. By continuously querying updated global threat intelligence databases, it provides an instant, highly reliable safety score to protect end-users from potential cyber-attacks. This API is indispensable for secure web browsers, automated link shorteners, and enterprise network security tools. Designed for ultra-fast, real-time threat detection, it proactively mitigates digital risks, ensuring a safe, trusted, and highly secure browsing experience for all users.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static safeBrowser({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/safe-browser',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Capture screenshot from url
     * This robust web utility endpoint instantly generates high-quality visual screenshots of any specified website URL. By utilizing a headless browser environment, it accurately captures complex web layouts, dynamic JavaScript elements, and modern CSS styles exactly as a real user would see them. This API is critically important for web archiving services, automated visual regression testing, and dynamic link preview generation. Designed for maximum reliability and speed, it effortlessly handles modern web technologies, providing developers with flawless visual snapshots to enhance monitoring and digital reporting.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static screenshot({
url,
preset,
fullpage,
size,
width,
height,
}: {
url: string,
preset?: string,
fullpage?: string,
size?: string,
width?: string,
height?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/screenshot',
            query: {
                'url': url,
                'preset': preset,
                'fullpage': fullpage,
                'size': size,
                'width': width,
                'height': height,
            },
        });
    }

    /**
     * Website Screenshot URL
     * Get a screenshot of a website.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static screenshotUrl({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/screenshot-url',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Source Code and Repository Secret Scanner
     * Scans raw source code, .env configurations, or public GitHub repositories for leaked credentials, private keys, database URIs, and API tokens inspired by Gitleaks and TruffleHog. Employs regex signatures and Shannon entropy heuristics to filter false positives.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static secretScanner({
url,
}: {
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/secret-scanner',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Source Code and Repository Secret Scanner
     * Scans raw source code, .env configurations, or public GitHub repositories for leaked credentials, private keys, database URIs, and API tokens inspired by Gitleaks and TruffleHog. Employs regex signatures and Shannon entropy heuristics to filter false positives.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSecretScanner({
url,
}: {
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/secret-scanner',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Security HTTP Headers Analyzer
     * Inspect and evaluate HTTP response security headers (HSTS, CSP, X-Frame-Options, etc.) with security scoring and letter grade rating.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityHeaders({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security-headers',
            query: {
                'url': url,
            },
        });
    }

    /**
     * SHA & MD5 Hash Generator
     * Generate MD5, SHA-1, SHA-256, or SHA-512 hashes for any text string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityHash({
text,
algo,
}: {
text: string,
algo?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security/hash',
            query: {
                'text': text,
                'algo': algo,
            },
        });
    }

    /**
     * IP Blacklist Check (DNSBL)
     * Check if an IP address is blacklisted in DNSBL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityIpBlacklist({
ip,
}: {
ip: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security/ip/blacklist',
            query: {
                'ip': ip,
            },
        });
    }

    /**
     * Password Strength Validator
     * Checks a password against standard security rules (Length, Uppercase, Numbers, Symbols) and returns a checklist.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityPasswordCheck({
password,
}: {
password: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security/password/check',
            query: {
                'password': password,
            },
        });
    }

    /**
     * Password Entropy Calculator (Bits)
     * Calculate the mathematical Shannon Entropy of a password to determine its true cryptographic strength.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityPasswordEntropy({
password,
}: {
password: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security/password/entropy',
            query: {
                'password': password,
            },
        });
    }

    /**
     * Password Policy Checker
     * Check a password against common security policies and return a detailed breakdown with strength score.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityPasswordPolicy({
password,
}: {
password: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security/password/policy',
            query: {
                'password': password,
            },
        });
    }

    /**
     * UK Police Categories
     * UK Police Categories API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityUkPoliceCategories(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security/uk/police/categories',
        });
    }

    /**
     * UK Police Neighbourhoods
     * UK Police Neighbourhoods API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityUkPoliceNeighbourhoods(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security/uk/police/neighbourhoods',
        });
    }

    /**
     * UK Police Stop and Search
     * UK Police Stop and Search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityUkPoliceStopAndSearch(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security/uk/police/stop/and/search',
        });
    }

    /**
     * UK Police Street Crimes
     * UK Police Street Crimes API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static securityUkPoliceStreetCrimes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/security/uk/police/street/crimes',
        });
    }

    /**
     * URL Shortener
     * Shorten a long URL using the CleanURI API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static shorturl({
url,
requestBody,
}: {
url: string,
requestBody?: {
url?: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/shorturl',
            query: {
                'url': url,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ekspansi singkatan kata
     * This comprehensive linguistic endpoint offers precise identification of root words (kata dasar) and discovers synonyms or equivalent terminologies within the Indonesian language. Utilizing a robust lexical database and advanced natural language processing algorithms, it significantly enhances search engine optimizations, text analytics, and educational applications. By accurately stripping affixes and providing meaningful semantic matches, this tool enables developers to build highly intelligent chat bots, content summarizers, and automated editorial tools, delivering superior linguistic accuracy and a deeper understanding of complex text structures.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static singkatanKata({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/singkatan-kata',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Simple website screenshot
     * This robust web utility endpoint instantly generates high-quality visual screenshots of any specified website URL. By utilizing a headless browser environment, it accurately captures complex web layouts, dynamic JavaScript elements, and modern CSS styles exactly as a real user would see them. This API is critically important for web archiving services, automated visual regression testing, and dynamic link preview generation. Designed for maximum reliability and speed, it effortlessly handles modern web technologies, providing developers with flawless visual snapshots to enhance monitoring and digital reporting.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ss({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ss',
            query: {
                'url': url,
            },
        });
    }

    /**
     * SSL/TLS Certificate Inspector
     * Inspects a domain's SSL certificate and returns its issuer, validity period, and days remaining until expiration natively.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sslChecker({
domain,
}: {
domain: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ssl/checker',
            query: {
                'domain': domain,
            },
        });
    }

    /**
     * SSL/TLS Certificate Inspector
     * Inspects a domain's SSL certificate and returns its issuer, validity period, and days remaining until expiration natively.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSslChecker({
domain,
}: {
domain: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/ssl/checker',
            query: {
                'domain': domain,
            },
        });
    }

    /**
     * Encode text or image into cover media (steganography)
     * This advanced cryptographic endpoint offers powerful steganography capabilities, allowing users to seamlessly hide secretive text or images within other cover media files. By manipulating the least significant bits of an image, it ensures that the embedded data remains completely undetectable to the human eye, providing an invisible layer of secure communication. This highly specialized tool is ideal for digital watermarking, confidential data transmission, and intellectual property protection. Built for precision and absolute data integrity, it guarantees that hidden payloads remain intact and fully recoverable.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static stego({
text,
image,
output,
}: {
text: string,
image: string,
output: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/stego',
            query: {
                'text': text,
                'image': image,
                'output': output,
            },
        });
    }

    /**
     * Text to unicodepad
     * This engaging typography endpoint instantly converts standard alphanumeric text into a diverse array of aesthetically pleasing Unicode font styles and distinctive typographic variations. By comprehensively mapping standard characters to stylized Unicode equivalents, it allows users to highly personalize their digital presence on social media, messaging apps, and gaming profiles. This API provides an incredibly seamless and instantaneous transformation process, equipping developers with the ability to offer rich, expressive text customization options that dramatically boost user engagement and creative expression across modern digital platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static styletext({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/styletext',
            query: {
                'text': text,
            },
        });
    }

    /**
     * List known subdomains
     * This critical cybersecurity endpoint conducts rapid, comprehensive safety assessments of any specified website URL, effectively identifying malicious domains, phishing threats, and known malware distributors. By continuously querying updated global threat intelligence databases, it provides an instant, highly reliable safety score to protect end-users from potential cyber-attacks. This API is indispensable for secure web browsers, automated link shorteners, and enterprise network security tools. Designed for ultra-fast, real-time threat detection, it proactively mitigates digital risks, ensuring a safe, trusted, and highly secure browsing experience for all users.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static subDomain({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/sub-domain',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Find subdomains
     * This critical cybersecurity endpoint conducts rapid, comprehensive safety assessments of any specified website URL, effectively identifying malicious domains, phishing threats, and known malware distributors. By continuously querying updated global threat intelligence databases, it provides an instant, highly reliable safety score to protect end-users from potential cyber-attacks. This API is indispensable for secure web browsers, automated link shorteners, and enterprise network security tools. Designed for ultra-fast, real-time threat detection, it proactively mitigates digital risks, ensuring a safe, trusted, and highly secure browsing experience for all users.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static subFinder({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/sub-finder',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Subdomain Finder via crt.name
     * Cari daftar subdomain dari sebuah domain berdasarkan data Certificate Transparency (crt.name).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static subdomain({
domain,
}: {
domain: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/subdomain',
            query: {
                'domain': domain,
            },
        });
    }

    /**
     * Subdomain Enumerator (OSINT)
     * Discovers subdomains for a target domain by scanning public Certificate Transparency (CT) logs using crt.sh. Essential for reconnaissance and bug bounties.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static subdomains({
domain,
}: {
domain: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/subdomains',
            query: {
                'domain': domain,
            },
        });
    }

    /**
     * Subdomain Enumerator (OSINT)
     * Discovers subdomains for a target domain by scanning public Certificate Transparency (CT) logs using crt.sh. Essential for reconnaissance and bug bounties.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSubdomains({
domain,
}: {
domain: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/subdomains',
            query: {
                'domain': domain,
            },
        });
    }

    /**
     * Meringkas teks
     * This comprehensive linguistic endpoint offers precise identification of root words (kata dasar) and discovers synonyms or equivalent terminologies within the Indonesian language. Utilizing a robust lexical database and advanced natural language processing algorithms, it significantly enhances search engine optimizations, text analytics, and educational applications. By accurately stripping affixes and providing meaningful semantic matches, this tool enables developers to build highly intelligent chat bots, content summarizers, and automated editorial tools, delivering superior linguistic accuracy and a deeper understanding of complex text structures.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static summarizerKata({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/summarizer-kata',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Tools cek tagihan pln
     * This financial utility endpoint enables users to swiftly check Indonesian state electricity (PLN) billing information and outstanding amounts. By interfacing seamlessly with billing inquiry services, it retrieves data regarding customer details, tariff/power, and current billing estimates.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tagihanPln({
nopel,
}: {
nopel: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tagihan-pln',
            query: {
                'nopel': nopel,
            },
        });
    }

    /**
     * TempMail.ing - Create Disposable Email
     * Generate a temporary disposable email address on TempMail.ing with selectable expiration duration (5, 10, 15, 20, 30, or 60 minutes).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tempmailIngCreate({
duration = 10,
}: {
/** Mailbox lifetime in minutes (5, 10, 15, 20, 30, or 60; default: 10) **/
duration?: 5 | 10 | 15 | 20 | 30 | 60,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tempmail-ing/create',
            query: {
                'duration': duration,
            },
        });
    }

    /**
     * TempMail.ing - Create Disposable Email
     * Generate a temporary disposable email address on TempMail.ing with selectable expiration duration (5, 10, 15, 20, 30, or 60 minutes).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTempmailIngCreate({
duration = 10,
}: {
/** Mailbox lifetime in minutes (5, 10, 15, 20, 30, or 60; default: 10) **/
duration?: 5 | 10 | 15 | 20 | 30 | 60,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/tempmail-ing/create',
            query: {
                'duration': duration,
            },
        });
    }

    /**
     * TempMail.ing - List Inbox Messages
     * List all received emails in a TempMail.ing temporary mailbox.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tempmailIngInbox({
email,
}: {
/** Temporary email address from /tools/tempmail-ing/create **/
email: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tempmail-ing/inbox',
            query: {
                'email': email,
            },
        });
    }

    /**
     * TempMail.ing - Read Specific Message
     * Read the full plain-text and HTML body of a specific message in a TempMail.ing mailbox by message ID or 1-based index.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tempmailIngMessage({
email,
id,
}: {
email: string,
/** Message ID or 1-based inbox index **/
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tempmail-ing/message',
            query: {
                'email': email,
                'id': id,
            },
        });
    }

    /**
     * Temp-Mail.io - Create Disposable Email
     * Generate a new disposable email address on Temp-Mail.io along with its mailbox token.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tempmailIoCreate({
minLength = 10,
maxLength = 10,
}: {
/** Minimum local-part length (5-20, default: 10) **/
minLength?: number,
/** Maximum local-part length (5-20, default: 10) **/
maxLength?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tempmail-io/create',
            query: {
                'min_length': minLength,
                'max_length': maxLength,
            },
        });
    }

    /**
     * Temp-Mail.io - Create Disposable Email
     * Generate a new disposable email address on Temp-Mail.io along with its mailbox token.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTempmailIoCreate({
minLength = 10,
maxLength = 10,
}: {
/** Minimum local-part length (5-20, default: 10) **/
minLength?: number,
/** Maximum local-part length (5-20, default: 10) **/
maxLength?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/tempmail-io/create',
            query: {
                'min_length': minLength,
                'max_length': maxLength,
            },
        });
    }

    /**
     * Temp-Mail.io - Check Inbox Messages
     * Retrieve incoming messages (including automatic 4-8 digit OTP extraction) for a Temp-Mail.io disposable email address.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tempmailIoInbox({
email,
}: {
/** Disposable email address generated by /tools/tempmail-io/create **/
email: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tempmail-io/inbox',
            query: {
                'email': email,
            },
        });
    }

    /**
     * Temp Email Domains
     * Get a list of active domains to generate temporary email addresses (Mail.tm).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tempmailDomains(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tempmail/domains',
        });
    }

    /**
     * Text Case Converter
     * Convert text between different cases: uppercase, lowercase, titlecase, camelCase, snake_case, kebab-case, SCREAMING_SNAKE.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textCase({
text,
_case,
}: {
text: string,
_case: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text/case',
            query: {
                'text': text,
                'case': _case,
            },
        });
    }

    /**
     * Naive Text Summarizer
     * A very basic local extractive text summarizer that extracts the most prominent sentences.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textNaiveSummary({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text/naive/summary',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Reading Time Estimator
     * Estimate how long it will take a human to read a given text (based on 200 words per minute).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textReadingTime({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text/reading/time',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Advanced Text Statistics
     * Get word and character counts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textStats({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text/stats',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Steganography Decoder
     * Extract a secret message hidden inside a text via zero-width characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textSteganoDecode({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text/stegano/decode',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Steganography Decoder
     * Extract a secret message hidden inside a text via zero-width characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTextSteganoDecode({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/text/stegano/decode',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Steganography Encoder
     * Hide a secret message inside a cover text using zero-width characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textSteganoEncode({
cover,
secret,
}: {
cover: string,
secret: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text/stegano/encode',
            query: {
                'cover': cover,
                'secret': secret,
            },
        });
    }

    /**
     * Steganography Encoder
     * Hide a secret message inside a cover text using zero-width characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTextSteganoEncode({
cover,
secret,
}: {
cover: string,
secret: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/text/stegano/encode',
            query: {
                'cover': cover,
                'secret': secret,
            },
        });
    }

    /**
     * AI Watermark Remover & Humanizer
     * Remove hidden Unicode steganography (zero-width, tag block, variation selectors, odd spaces, homoglyphs) from AI text. Optional humanize mode rewrites structural AI patterns (bot framing, markdown, lists, em dashes, cliches, uniform sentence and paragraph lengths).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textWatermarkRemove({
text,
humanize,
}: {
text: string,
humanize?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text/watermark/remove',
            query: {
                'text': text,
                'humanize': humanize,
            },
        });
    }

    /**
     * AI Watermark Remover & Humanizer
     * Remove hidden Unicode steganography (zero-width, tag block, variation selectors, odd spaces, homoglyphs) from AI text. Optional humanize mode rewrites structural AI patterns (bot framing, markdown, lists, em dashes, cliches, uniform sentence and paragraph lengths).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTextWatermarkRemove({
text,
humanize,
}: {
text: string,
humanize?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/text/watermark/remove',
            query: {
                'text': text,
                'humanize': humanize,
            },
        });
    }

    /**
     * Text Word Count & Stats
     * Analyze text and return word count, character count, sentence count, paragraph count, average word length, and estimated reading time.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textWordcount({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text/wordcount',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Convert text to binary
     * This highly reliable utility endpoint effortlessly encodes standard human-readable text strings into their fundamental binary code representations. By converting complex alphanumeric characters and symbols into standardized sequences of zeros and ones, it bridges the gap between high-level language and low-level machine processing. This API is particularly useful for educational platforms teaching computer science concepts, cryptographic testing environments, and low-level data transmission protocols. Built to guarantee absolute precision and zero data loss, it ensures fast, highly accurate textual transformations for any technical or analytical requirement.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static text2Biner({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text2biner',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Convert text to base64 buffer
     * This critical backend utility endpoint seamlessly converts standard plaintext strings into robust, base64 encoded buffer formats. It acts as an essential foundational tool for complex data serialization, ensuring that textual data can be safely embedded within binary protocols, image metadata, and secure network transmissions. Developers rely on this high-performance API to prepare data for cryptographic hashing, complex file generation, and secure API communications. Engineered for ultra-low latency and maximum reliability, it handles diverse character sets effortlessly, ensuring flawless data integrity across modern distributed infrastructures.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static text2Buffer({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/text2buffer',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TikTok Account Stalker (Tikip.us)
     * Lookup TikTok user statistics, followers, following, total hearts, creation date, and region via Tikip.us API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tikipStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tikip/stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * TikTok Account Intelligence and Stalker
     * Lookup TikTok user profiles by username or link to retrieve follower counts, verification, bio, avatar, and registration date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tiktokFinder({
user,
}: {
user: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tiktok/finder',
            query: {
                'user': user,
            },
        });
    }

    /**
     * TikTok Account Intelligence and Stalker
     * Lookup TikTok user profiles by username or link to retrieve follower counts, verification, bio, avatar, and registration date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTiktokFinder({
user,
}: {
user: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/tiktok/finder',
            query: {
                'user': user,
            },
        });
    }

    /**
     * Current UTC Time
     * Get the current UTC time based on server system clock.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static timeCurrent(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/time/current',
        });
    }

    /**
     * Detailed Date Difference
     * Calculate the exact difference between two dates broken down into Years, Months, and Days (e.g. exact age).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static timeDateDiffDetail({
start,
end,
}: {
start: string,
end?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/time/date/diff/detail',
            query: {
                'start': start,
                'end': end,
            },
        });
    }

    /**
     * Historical Day of the Week
     * Calculate what day of the week a specific historical date fell on using Zellers Congruence.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static timeDayOfWeek({
date,
}: {
date: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/time/day/of/week',
            query: {
                'date': date,
            },
        });
    }

    /**
     * Time Duration Formatter
     * Format seconds into HH:MM:SS.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static timeFormat({
seconds,
}: {
seconds: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/time/format',
            query: {
                'seconds': seconds,
            },
        });
    }

    /**
     * Leap Year Calculator
     * Check if a year is a leap year and get the next 5 leap years.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static timeLeapYear({
year,
}: {
year: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/time/leap/year',
            query: {
                'year': year,
            },
        });
    }

    /**
     * Relative Time Formatter
     * Convert a timestamp or date into a human-readable relative time (e.g., "5 minutes ago").
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static timeRelative({
date,
}: {
date: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/time/relative',
            query: {
                'date': date,
            },
        });
    }

    /**
     * Timezone Hour Difference
     * Calculate the exact hour difference between two UTC timezone offsets.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static timeTimezoneDiff({
utc1,
utc2,
}: {
utc1: string,
utc2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/time/timezone/diff',
            query: {
                'utc1': utc1,
                'utc2': utc2,
            },
        });
    }

    /**
     * List All Timezones
     * Retrieve a complete list of all available IANA timezones natively.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static timeTimezones(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/time/timezones',
        });
    }

    /**
     * World Clock by Timezone
     * Get the current date and time for a specific IANA timezone.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static timeWorld({
timezone,
}: {
timezone?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/time/world',
            query: {
                'timezone': timezone,
            },
        });
    }

    /**
     * To pdf (all)
     * Convert 1-20 JPEG or PNG URLs to a PDF in order. All pages must succeed.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static toPdf({
name,
url,
}: {
name: string,
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/to-pdf',
            query: {
                'url': url,
                'name': name,
            },
        });
    }

    /**
     * To pdf (all)
     * Convert 1-20 JPEG or PNG URLs to a PDF in order. All pages must succeed.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postToPdf({
name,
url,
}: {
name: string,
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/to-pdf',
            query: {
                'url': url,
                'name': name,
            },
        });
    }

    /**
     * To qr (all)
     * This highly efficient visual utility endpoint instantly generates precise, scannable Quick Response (QR) codes from standard text, web URLs, or complex data payloads. By leveraging robust encoding algorithms, it produces high-resolution graphical assets that flawlessly bridge the gap between digital content and the physical world. This API is indispensable for modern marketing campaigns, contactless payment systems, digital ticketing, and inventory tracking. Designed for instantaneous rendering and maximum scannability, it empowers developers to seamlessly integrate dynamic, highly reliable QR code generation into any modern application.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static toQr({
data,
}: {
data: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/to-qr',
            query: {
                'data': data,
            },
        });
    }

    /**
     * To qr (all)
     * This highly efficient visual utility endpoint instantly generates precise, scannable Quick Response (QR) codes from standard text, web URLs, or complex data payloads. By leveraging robust encoding algorithms, it produces high-resolution graphical assets that flawlessly bridge the gap between digital content and the physical world. This API is indispensable for modern marketing campaigns, contactless payment systems, digital ticketing, and inventory tracking. Designed for instantaneous rendering and maximum scannability, it empowers developers to seamlessly integrate dynamic, highly reliable QR code generation into any modern application.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postToQr({
data,
}: {
data: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/to-qr',
            query: {
                'data': data,
            },
        });
    }

    /**
     * Translate text
     * This sophisticated linguistic endpoint delivers highly accurate, real-time text translation across a vast array of global languages. By leveraging advanced neural machine translation models, it comprehensively understands contextual nuances, idiomatic expressions, and complex grammar structures, ensuring smooth and natural-sounding results. This powerful API is essential for internationalizing digital applications, breaking down communication barriers in global chat platforms, and localizing dynamic web content. Engineered for incredibly low latency and high scalability, it seamlessly empowers businesses to connect with a truly global audience effortlessly.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static translate({
text,
lang,
}: {
text: string,
lang: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/translate',
            query: {
                'text': text,
                'lang': lang,
            },
        });
    }

    /**
     * Tts (all)
     * Generate Indonesian MP3 speech for up to 1000 characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tts({
text,
}: {
text?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tts',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Tts (all)
     * Generate Indonesian MP3 speech for up to 1000 characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTts({
text,
}: {
text?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/tts',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Text to speech google
     * Generate Indonesian MP3 speech for up to 1000 characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ttsGoogle({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/tts/google',
            query: {
                'text': text,
            },
        });
    }

    /**
     * UK Bank Holidays
     * Get the official list of UK bank holidays (England, Wales, Scotland, NI).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ukholidays(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ukholidays',
        });
    }

    /**
     * UK Police Forces
     * Get a list of all UK Police forces.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ukpoliceForces(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/ukpolice/forces',
        });
    }

    /**
     * Bypass Short URL
     * Reveals the original destination link behind a shortened URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static unshorten({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/unshorten',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Bypass Short URL
     * Reveals the original destination link behind a shortened URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postUnshorten({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/unshorten',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Multi-platform social media and domain username availability checker
     * Checks username availability simultaneously across GitHub, Telegram, Chess.com, Steam, Roblox, Twitch, Linktree, GitLab, and 9 domain TLDs (.com, .id, .net, .org, .io, .dev, .me, .xyz, .app).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static usernameChecker({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/username/checker',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Multi-platform social media and domain username availability checker
     * Checks username availability simultaneously across GitHub, Telegram, Chess.com, Steam, Roblox, Twitch, Linktree, GitLab, and 9 domain TLDs (.com, .id, .net, .org, .io, .dev, .me, .xyz, .app).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postUsernameChecker({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/username/checker',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Color Space Analyzer
     * Analyze a HEX color, calculate relative luminance, and recommend WCAG compliant text color.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesColorAnalyzer({
hex,
}: {
hex: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/utilities/color/analyzer',
            query: {
                'hex': hex,
            },
        });
    }

    /**
     * Ejaan Angka Rupiah (Terbilang)
     * Convert numbers into Indonesian text (Terbilang).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesTerbilang({
angka,
rupiah = false,
}: {
angka: number,
rupiah?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/utilities/terbilang',
            query: {
                'angka': angka,
                'rupiah': rupiah,
            },
        });
    }

    /**
     * Ejaan Angka Rupiah (Terbilang)
     * Convert numbers into Indonesian text (Terbilang).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postUtilitiesTerbilang({
angka,
rupiah = false,
}: {
angka: number,
rupiah?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/utilities/terbilang',
            query: {
                'angka': angka,
                'rupiah': rupiah,
            },
        });
    }

    /**
     * Plat Nomor Kendaraan
     * Decode Indonesian vehicle license plate to find its origin region.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static utilitiesVehiclePlate({
plate,
}: {
plate: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/utilities/vehicle/plate',
            query: {
                'plate': plate,
            },
        });
    }

    /**
     * Plat Nomor Kendaraan
     * Decode Indonesian vehicle license plate to find its origin region.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postUtilitiesVehiclePlate({
plate,
}: {
plate: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/utilities/vehicle/plate',
            query: {
                'plate': plate,
            },
        });
    }

    /**
     * Generate virtual credit card
     * Test data only. Not valid payment credentials. This highly specialized financial utility endpoint dynamically generates simulated Virtual Credit Card (VCC) details, including validly formatted card numbers, expiration dates, and security codes based on industry-standard BIN algorithms. It is strictly designed for safe, closed-loop testing environments, enabling developers to rigorously validate payment gateways, e-commerce checkout flows, and financial verification logic without ever risking real financial assets. Built for rapid, secure, and compliant data generation, this robust API ensures that testing procedures are comprehensively thorough, highly realistic, and completely isolated from live production transactions.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static vccGenerator({
type,
count,
}: {
type: string,
count: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/vcc-generator',
            query: {
                'type': type,
                'count': count,
            },
        });
    }

    /**
     * URL Virus Scanner
     * Scans a URL for malware and malicious behavior using Threat Intelligence and Cloudflare Zero Trust Security DNS.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static virusscan({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/virusscan',
            query: {
                'url': url,
            },
        });
    }

    /**
     * URL Virus Scanner
     * Scans a URL for malware and malicious behavior using Threat Intelligence and Cloudflare Zero Trust Security DNS.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postVirusscan({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/tools/virusscan',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Open-Meteo Weather Forecast Endpoint
     * Fetch hourly temperature forecast from Open-Meteo.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static weather({
latitude,
longitude,
forecastDays,
timezone,
}: {
latitude: number,
longitude: number,
forecastDays?: number,
timezone?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/weather',
            query: {
                'latitude': latitude,
                'longitude': longitude,
                'forecast_days': forecastDays,
                'timezone': timezone,
            },
        });
    }

    /**
     * Website Availability Check
     * Check if a website is online.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static websiteStatus({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/website/status',
            query: {
                'url': url,
            },
        });
    }

    /**
     * WHOIS Domain Lookup
     * Perform WHOIS lookup for a domain.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static whois({
domain,
}: {
domain: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/tools/whois',
            query: {
                'domain': domain,
            },
        });
    }

}