// ReadData.js
// 2024-06-13

import { Utils } from "./utils.js"

/**
 * 集水區觀測雨量{{ AreaNo:string, ObsTime:Date, Value:number}[]} RainData
 */
export let RainData;

/** 讀取降雨資料
* @param {string}  URL = `../data/2024/09_TimeSeries.txt`;
 */
export async function ReadData(URL) {
    console.log(`Reading data from: ${URL}`);
    try {
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const text = await response.text();
        RainData = ParseData(text); // Keep this for now for compatibility
        return RainData; // Return the parsed data
    } catch (e) {
        console.error(`ReadData() failed for URL: ${URL}`, e);
        RainData = []; // Reset on error
        return []; // Return empty array on error
    }
};

function ParseLine(line) {
    //    const line = "RFETS 2024-05-01T00:00 43.31";

    // Split the line using a regular expression to handle the different parts
    const parts = line.split(/\s+/);

    // Extract the individual components
    const AreaNo = parts[0];
    let tmp = parts[1];
    // console.log(tmp)
    let s = tmp.replace('T', ' ')
    let ObsTime = Utils.StringToDateTime(s);
    const Value = parseFloat(parts[2]);

    return { AreaNo, ObsTime, Value }
}

function ParseData(text) {
    let data = [];
    let lines = text.split('\r\n')
    lines.forEach(x => {
        if (x[0] === ';' || (x.trim().length) === 0) {
            console.log('skip line')
        } else {
            let record = ParseLine(x);
            data.push(record);
        }
    });
    return data;
}