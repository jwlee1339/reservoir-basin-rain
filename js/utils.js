/*
 * utils.js
 * Copyright (c) 2025 多采科技有限公司.
 * All rights reserved.
 * 2023-07-15
 */

export class Utils {

    /** Taiwan time UTC+8 in hours */ 
    static Taiwan_UTC = +8; // UTC+8 in hours

    /**
     * 檢查日期時間字串
     * @param {string} dateString ex."2022-10-16 15:00"
     */
    static IsValidDateTime(dateString) {
        let date = new Date(dateString);
        let res = date instanceof Date && !isNaN(date.valueOf());
        // console.log(`IsValidDateTime(${dateString}):`,res);
        return res;
    }

    /**
         *  find min. and max. of runoff
         * @param {number[][]} array 
         * @returns 
         */
    static FindMinMax(array) {
        let min = 9999;
        let max = -9999;

        for (let i = 0; i < array.length; i++) {
            min = Math.min(min, array[i][1]);
            max = Math.max(max, array[i][1]);
        }
        return [min, max];
    }

    /**
     * 找最小值
     * @param {[[tm, value],...]} array
     * @returns [maxvalue, index]
     */
    static FindMin(array) {
        let min = Number.MAX_VALUE;
        let index = -1;

        if (array === null || array.length === 0) return { min, index };

        for (let i = 0; i < array.length; i++) {
            if (min > +array[i][1]) {
                min = +array[i][1];
                index = i;
            }
        }
        return { min, index };
    };

    // find maximum balue of array
    // array : [[tm, value],...]
    // return with : [maxvalue, index]
    static FindMax = (array) => {
        if (array === null || array.length === 0)
            return [-999.9, -999.9];
        let maxvalue = -999.9;
        let index = -1;
        for (let i = 0; i < array.length; i++) {
            if (maxvalue < array[i][1]) {
                maxvalue = array[i][1];
                index = i;
            }
        }
        return [maxvalue, index];
    };

    // add minutes
    /**
     * @param {Date} date
     * @param {number} m
     */
    static addMinutes(date, m) {
        let copiedDate = new Date(date.getTime());
        copiedDate.setMinutes(copiedDate.getMinutes() + m);
        return copiedDate;
    }
    /**
     * add hours
     * @param {Date} date 
     * @param {number} h 
     * @returns {Date}
     */
    static addHours(date, h) {
        var copiedDate = new Date(date.getTime());
        copiedDate.setHours(copiedDate.getHours() + h);
        return copiedDate;
    }

    /**
     * "2022-10-16 11:00" -> "YYYYMMDDHH"
     * @param {string} date_string
     */
    static StrToYYYYMMDDHH(date_string) {
        console.log(date_string)
        let date = Utils.StringToDateTime(date_string);
        console.log({ date })
        // @ts-ignore
        let YYYYMMDDHH = Utils.DateToYYYYMMDDHHMM(date);
        return YYYYMMDDHH;
    }

    /**
     * "2022-10-16 11:00" -> "YYYYMMDDHH00"
     * @param {string } date_string
     */
    static StrToYYYYMMDDHH00(date_string) {
        // console.log(date_string)
        let date = Utils.StringToDateTime(date_string);
        // console.log({date})
        // @ts-ignore
        let YYYYMMDDHH00 = `${Utils.DateToYYYYMMDDHH(date)}`;
        return YYYYMMDDHH00;
    }
    /**
     * Date -> YYYYMMDDHHMM
     * @param date 
     * @returns string
     */
    static DateToYYYYMMDDHHMM(date) {
        // date to yyyymmddhhmm
        let yyyy = date.getFullYear();
        let mm = date.getMonth() < 9 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1); // getMonth() is zero-based
        let dd = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let min = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        let res = `${yyyy}${mm}${dd}${hh}${min}`;
        return res;
    }
    /**
     * Date -> YYYYMMDDHHMM00
     * @param date 
     * @returns string
     */
    static DateToYYYYMMDDHH00(date) {
        // date to yyyymmddhhmm
        let yyyy = date.getFullYear();
        let mm = date.getMonth() < 9 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1); // getMonth() is zero-based
        let dd = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let min = "00";
        let res = `${yyyy}${mm}${dd}${hh}${min}`;
        return res;
    }
    /**
     * Date -> YYYY-MM-DD HH:MM
     * @param date 
     * @returns string
     */
    static DateToYYYYMMDDHHMM_Dash(date) {
        // date to yyyymmddhhmm
        let yyyy = date.getFullYear();
        let mm = date.getMonth() < 9 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1); // getMonth() is zero-based
        let dd = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let min = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        let res = `${yyyy}-${mm}-${dd} ${hh}:${min}`;
        return res;
    }
    /**
     * Date -> YYYY-MM-DD HH:M0
     * @param date 
     * @returns string
     */
    static DateToYYYYMMDDHHM0_Dash(date) {
        // date to yyyymmddhhmm
        let yyyy = date.getFullYear();
        let mm = date.getMonth() < 9 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1); // getMonth() is zero-based
        let dd = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let t = date.getMinutes();

        t = Math.floor(t / 10) * 10;

        let min = t < 10 ? "0" + t : t;
        let res = `${yyyy}-${mm}-${dd} ${hh}:${min}`;
        return res;
    }
    /**
     * Date -> YYYY-MM-DD HH:MM
     * @param date 
     * @returns string
     */
    static DateToMMDDHHMM_Dash(date) {
        // date to yyyymmddhhmm
        let yyyy = date.getFullYear();
        let mm = date.getMonth() < 9 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1); // getMonth() is zero-based
        let dd = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let min = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        let res = `${mm}-${dd} ${hh}:${min}`;
        return res;
    }

    /**
     * Date -> YYYY-MM-DD
     * @param date 
     * @returns string
     */
    static DateToYYYYMMDD_Dash(date) {
        let yyyy = date.getFullYear();
        let mm = date.getMonth() < 9 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1); // getMonth() is zero-based
        let dd = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let res = `${yyyy}-${mm}-${dd}`;
        return res;
    }

    /**
     * Date -> YYYY-MM-DD HH:MM:SS
     * @param date 
     * @returns string
     */
    static DateToYYYYMMDDHHMMSS_Dash(date) {
        // date to yyyymmddhhmm
        let yyyy = date.getFullYear();
        let mm = date.getMonth() < 9 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1); // getMonth() is zero-based
        let dd = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let min = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        let sec = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        let res = `${yyyy}-${mm}-${dd} ${hh}:${min}:${sec}`;
        return res;
    }

    /**
     * Date -> YYYY-MM-DD HH:00
     * @param date 
     * @returns string
     */
    static DateToYYYYMMDDHH00_Dash(date) {
        // date to yyyymmddhhmm
        let yyyy = date.getFullYear();
        let mm = date.getMonth() < 9 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1); // getMonth() is zero-based
        let dd = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let min = "00";
        let res = `${yyyy}-${mm}-${dd} ${hh}:${min}`;
        return res;
    }

    // add notation on flot chart
    // text = "�[��"
    // @ts-ignore
    static AddStageAnnotation = function (plot, placeholder, tm, maxValue, text) {
        var o = plot.pointOffset({ x: tm, y: maxValue });
        // let text = "�[��";
        let ctx = plot.getCanvas().getContext("2d"); // get the context
        // let metrics = ctx.measureText(text);
        // let top = o.top - metrics.height;
        let top = o.top - 15;

        placeholder.append("<div style='position:absolute;left:" +
            (o.left) +
            "px;top:" +
            top +
            `px;color:#000;font-size:smaller'>${text}</div>`);
        // drawing
        ctx.beginPath();

    };
    // --------------------------- String -> Date --------------------------------
    /**
     * Converts a date-time string into a Date object.
     * Assumes the string is in a format recognized by the Date constructor, like "YYYY-MM-DD HH:MM".
     * @param {string} dateTimeString e.g., "2024-07-22 01:00"
     * @returns {Date}
     */
    static StringToDateTime = function (dateTimeString) {
        // The Date constructor can directly parse "YYYY-MM-DD HH:MM" if we replace the space with 'T'.
        // This is more robust than manual parsing.
        return new Date(dateTimeString.replace(' ', 'T'));
    };
    /** FetchData(): 讀取資料 
     * @param {string} URL API網址及參數
     * @param {number} timeout 時間限制(秒)
     * @returns {{string,json}[]}
     */
    static async FetchData(URL, timeout) {
        // 創建一個 AbortController 物件
        const controller = new AbortController();

        // 設置一個 5 秒的超時計時器
        const timeoutId = setTimeout(() => controller.abort(), timeout);

        // 檔案位置相對於網頁HTML
        try {
            // 使用 await 等待 fetch 函數的返回值
            const response = await fetch(URL, { signal: controller.signal });
            if (!response.ok) {
                console.error('Network response was not ok');
                return ["NG", null];
            }
            // 使用 await 等待 json () 方法的返回值
            const data = await response.json();
            console.log(data);
            // 回傳 JSON 數據
            return ["OK", data];
        } catch (error) {
            console.error('There was a problem with the fetch operation:', error);
        }
        return ["NG", null];
    }
}