/*
 * DataReader.js
 * Copyright (c) 2025 多采科技有限公司.
 * All rights reserved.
 * 2024-06-13
 *
 * A generic module for reading and parsing time-series data files.
 */

import { Utils } from "./utils.js";

/**
 * Parses a single line of the data file.
 * @param {string} line A single line from the text file.
 * @returns {{AreaNo: string, ObsTime: Date, Value: number}}
 */
function parseLine(line) {
    // Split the line by one or more whitespace characters
    const parts = line.trim().split(/\s+/);
    if (parts.length < 3) {
        console.warn(`Skipping malformed line: ${line}`);
        return null;
    }

    const AreaNo = parts[0];
    // The timestamp is expected to be in ISO 8601 format (e.g., 2024-05-01T00:00)
    // new Date() can parse this format directly.
    const ObsTime = new Date(parts[1]);
    const Value = parseFloat(parts[2]);

    // Check if date is valid
    if (isNaN(ObsTime.getTime())) {
        console.warn(`Skipping line with invalid date: ${line}`);
        return null;
    }

    return { AreaNo, ObsTime, Value };
}

/**
 * Parses the text content of a data file.
 * @param {string} text The text content of the file.
 * @returns {{AreaNo: string, ObsTime: Date, Value: number}[]}
 */
function parseData(text) {
    return text
        .split(/\r?\n/) // Handles both LF and CRLF line endings
        .map(line => line.trim())
        .filter(line => line && !line.startsWith(';')) // Ignore empty lines and comments
        .map(parseLine)
        .filter(record => record !== null); // Filter out any records that failed to parse
}

/**
 * Fetches and parses time-series data from a given URL.
 * @param {string} URL The URL of the data file.
 * @returns {Promise<{AreaNo: string, ObsTime: Date, Value: number}[]>} A promise that resolves with the parsed data.
 */
export async function readTimeSeriesData(URL) {
    console.log(`Reading time-series data from: ${URL}`);
    try {
        const response = await fetch(URL);
        if (!response.ok) {
            // Provide a more user-friendly error message
            const errorText = await response.text();
            throw new Error(`讀取檔案失敗: ${response.status} ${response.statusText}. URL: ${URL}. Server response: ${errorText}`);
        }
        const text = await response.text();
        return parseData(text);
    } catch (e) {
        console.error(`readTimeSeriesData() failed for URL: ${URL}`, e.message);
        // Re-throw the error to be handled by the caller (e.g., in main.js)
        throw e;
    }
}