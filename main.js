/*
 * main.js
 * Copyright (c) 2025 多采科技有限公司.
 * All rights reserved.
 * 2025-09-25
 */

import { readTimeSeriesData } from "./js/DataReader.js";
import { Chart2 } from "./js/Chart2.js";
import { RunoffCoeff } from "./js/RunoffCoeff.js";
import { Utils } from "./js/utils.js";

"use strict";

//-----Global
let TimeInterv = 3600.0; // seconds
//-----

/**
 * 取出指定key的資料，轉換資料格式提供降雨逕流繪圖元件使用
 * @param {{AreaNo:string, ObsTime:Date, Value:number}[]} rainDataArray 
 * @param {{AreaNo:string, ObsTime:Date, Value:number}[]} resInfDataArray 
 * @returns 
 */
function ToChartData(rainDataArray, resInfDataArray) {
    // 使用 Map 進行時間戳匹配，更安全可靠
    const resInfMap = new Map(resInfDataArray.map(item => [item.ObsTime.getTime(), item.Value]));

    const chartData = {
        DateTime: [],
        Rain: [],
        Runoff: []
    };

    rainDataArray.forEach(rainItem => {
        chartData.DateTime.push(Utils.DateToYYYYMMDDHHMM_Dash(rainItem.ObsTime));
        chartData.Rain.push(rainItem.Value < 0 ? null : rainItem.Value);

        const runoffValue = resInfMap.get(rainItem.ObsTime.getTime());
        if (runoffValue !== undefined) {
            chartData.Runoff.push(runoffValue < 0 ? null : runoffValue);
        } else {
            // 如果在對應時間點找不到流量資料，則填入 null
            chartData.Runoff.push(null);
        }
    });

    return chartData;
}

function GenOptions(Keys) {
    let options = "";
    Keys.forEach(x => {
        let s = x.split('$');
        options += `<option value=${x}>${s[0]}</option>`;
    });
    return options;
}

/**
 * 降雨逕流繪圖元件入口
 * @param {*} PlotData
 */
function DrawChart(PlotData, ResId, missingCount) {
    // console.log(PlotData);

    // 繪製降雨逕流歷線圖
    let chart2 = new Chart2(PlotData, "#Chart_Hydrograph", 60);
    chart2.plotRainfallRunoff();
    // 計算逕流係數
    // 集水區面積
    let BasinArea = ReservoirDict[ResId].BasinArea;
    if (BasinArea === undefined){
        console.error(`DrawChart(),集水區面積不可為undefined!`)
        return;
    }
    // 過濾掉 null 值，再計算逕流係數
    const validRain = PlotData.Rain.filter(v => v !== null);
    const validRunoff = PlotData.Runoff.filter(v => v !== null);

    let Co = RunoffCoeff(BasinArea, validRain, validRunoff, TimeInterv);
    let runoffMsg = `<span style="font-weight:bold;">逕流係數=${Co.toFixed(2)}</span>`;
    let missingMsg = `<span class="ms-4">入流量缺漏資料: ${missingCount} 筆</span>`;

    $("#runoff-coeff").html(runoffMsg + missingMsg);
}
/**
 * 過濾取得指定日期時間區間的資料 (包含開始時間點)
 * @param {*} data 
 * @param {string} startDateStr 
 * @param {string} endDateStr 
 * @returns 
 */
function GetDataByDate(data, startDateStr, endDateStr) {
    // console.log({startDateStr})
    // console.log({endDateStr})
    // "2024-05-01" -> "2024-05-01T00:00:00" in local time
    // 避免直接使用 new Date("YYYY-MM-DD")，因其在不同瀏覽器中可能被解析為 UTC
    const [year, month, day] = startDateStr.split('-').map(Number);
    const startDate = new Date(year, month - 1, day);

    const endDate = new Date(endDateStr);

    if (!data) {
        console.error("GetDataByDate received undefined data.");
        return [];
    }

    const filteredData = data.filter(item => {
        return (item.ObsTime.getTime() >= startDate.getTime() && item.ObsTime.getTime() <= endDate.getTime());
    });
    return filteredData;
}

/** 水庫名稱與子集水區編號、集水區面積(平方公里) */
let ReservoirDict = {
    "RFETS": {
        AreaNo: "09",
        BasinArea: 303
    },
    "RSHME": {
        AreaNo:"05",
        BasinArea: 756
    }
};

/**
 * 讀取集水區平均雨量以及水庫入流量時間序列
 * @param {string} year 西元年
 * @param {string} ResId 水庫名稱, ex. "RFETS", "RSHME"
 * @returns {Promise<{rain: any[], resInflow: any[]}>}
 */
async function ReadDataFromURL(year, ResId) {
    console.log("---讀取時間序列,year=", year, " ResId=",ResId)
    if (ResId === undefined) {
        throw new Error(`ReadDataFromURL(), 缺少水庫名稱!, ResId=${ResId}`);
    }
    let AreaNo = ReservoirDict[ResId].AreaNo;
    if (AreaNo === undefined) {
        throw new Error(`ReadDataFromURL(), 找不到水庫集水區名稱!, ResId=${ResId}`);
    }
    const rainDataURL = `./data/${year}/${AreaNo}_RstAvgTimeSeries.txt`;
    const gridRainDataURL = `./data/${year}/${AreaNo}_GridTimeSeries.txt`;
    const resInfDataURL = `./data/${year}/${ResId}_TimeSeries.txt`;

    // 使用 Promise.allSettled，即使部分檔案讀取失敗也不會中斷所有請求
    const results = await Promise.allSettled([
        readTimeSeriesData(rainDataURL),      // 0: station rain
        readTimeSeriesData(gridRainDataURL),  // 1: grid rain
        readTimeSeriesData(resInfDataURL)     // 2: reservoir inflow
    ]);

    return {
        rainResult: results[0],
        gridRainResult: results[1],
        resInflowResult: results[2]
    };
}

// ------------------------------------------- start here ----------------------------------
const appState = {
    currentYear: null,       // 追蹤目前已載入的資料年份
    currentResId: null,      // 追蹤目前已載入資料的水庫ID
    rainData: [],            // 全域的原始雨量資料
    gridRainData: [],        // 全域的網格雨量資料
    currentRainSource: 'station', // 'station' or 'grid'
    resInflowData: [],       // 全域的內插後入流量資料
    topPeaks: [],            // 追蹤最高流量事件
    missingInflowCount: 0,   // 追蹤缺漏資料筆數
    error: null,             // 儲存錯誤訊息
    chartData: null          // 儲存當前圖表的資料，供分頁切換使用
};

/**
 * 使用線性內插法填補資料缺漏值。
 * @param {{ObsTime: Date, Value: number}[]} data - 包含觀測時間和數值的資料陣列。
 * @returns {{ObsTime: Date, Value: number}[]} - 填補缺漏值後的資料陣列。
 */
function interpolateMissingData(data) {
    if (!data || data.length === 0) {
        return [];
    }

    const interpolatedData = [...data]; // 創建資料副本以避免修改原始資料

    for (let i = 0; i < interpolatedData.length; i++) {
        if (interpolatedData[i].Value < 0) { // 假設 < 0 為缺漏標記
            let gapStartIndex = i;
            let gapEndIndex = i;

            // 找到缺漏資料區間的結尾
            while (gapEndIndex < interpolatedData.length && interpolatedData[gapEndIndex].Value < 0) {
                gapEndIndex++;
            }
            
            const prevPoint = gapStartIndex > 0 ? interpolatedData[gapStartIndex - 1] : null;
            const nextPoint = gapEndIndex < interpolatedData.length ? interpolatedData[gapEndIndex] : null;
            
            // 僅在缺漏區間前後都有有效點時才進行內插
            if (prevPoint && prevPoint.Value >= 0 && nextPoint && nextPoint.Value >= 0) {
                const timeDiffTotal = nextPoint.ObsTime.getTime() - prevPoint.ObsTime.getTime();
                const valueDiffTotal = nextPoint.Value - prevPoint.Value;

                for (let j = gapStartIndex; j < gapEndIndex; j++) {
                    const pointToInterpolate = interpolatedData[j];
                    const timeDiffCurrent = pointToInterpolate.ObsTime.getTime() - prevPoint.ObsTime.getTime();
                    const interpolatedValue = prevPoint.Value + (valueDiffTotal * (timeDiffCurrent / timeDiffTotal));                    
                    pointToInterpolate.Value = Math.max(interpolatedValue, 0); // 確保內插值不為負
                }
            }
            // 如果缺漏區間在資料開頭或結尾，則暫不處理，保留為負值。

            i = gapEndIndex - 1; // 將索引跳到已處理區間的末尾
        }
    }
    return interpolatedData;
}

/**
 * 從資料中找出前N個最高峰，且確保峰值之間至少間隔指定的小時數。
 * @param {{ObsTime: Date, Value: number}[]} data - 已內插的流量資料。
 * @param {number} count - 要找出的峰值數量。
 * @param {number} separationHours - 峰值之間的最小時間間隔（小時）。
 * @returns {{ObsTime: Date, Value: number}[]} - 峰值資料陣列。
 */
function findTopPeaks(data, count, separationHours) {
    if (!data || data.length < 3) {
        return [];
    }

    const peaks = [];
    // 找出所有局部最大值
    for (let i = 1; i < data.length - 1; i++) {
        const prev = data[i - 1].Value;
        const current = data[i].Value;
        const next = data[i + 1].Value;
        if (current > prev && current > next && current > 0) {
            peaks.push(data[i]);
        }
    }

    // 依流量由高到低排序
    peaks.sort((a, b) => b.Value - a.Value);

    const topPeaks = [];
    const separationMillis = separationHours * 60 * 60 * 1000;

    for (const peak of peaks) {
        if (topPeaks.length >= count) {
            break;
        }

        let isFarEnough = true;
        for (const topPeak of topPeaks) {
            if (Math.abs(peak.ObsTime.getTime() - topPeak.ObsTime.getTime()) < separationMillis) {
                isFarEnough = false;
                break;
            }
        }

        if (isFarEnough) {
            topPeaks.push(peak);
        }
    }

    return topPeaks;
}

/**
 * 將最高流量排行填入下拉選單
 * @param {{ObsTime: Date, Value: number}[]} peaks - 峰值資料陣列。
 */
function populatePeakFlowDropdown(peaks) {
    const select = document.getElementById('peak-flow-select');
    select.innerHTML = '<option value="" selected>--- 請選擇 ---</option>'; // 清空並加入預設選項
    peaks.forEach((peak, index) => {
        const dateStr = Utils.DateToYYYYMMDD_Dash(peak.ObsTime);
        const flowStr = peak.Value.toFixed(1);
        const option = new Option(`第 ${index + 1} 名: ${dateStr} (${flowStr} cms)`, dateStr);
        select.add(option);
    });
}

/**
 * 根據 UI 上的日期和天數設定，從已載入的資料中篩選並繪製圖表。
 */
function drawFilteredChart() {
    const flotContainer = $("#Chart_Hydrograph");
    flotContainer.empty(); // 清空 Flot 圖表容器

    if (appState.error) {
        flotContainer.html(`<div class="alert alert-danger m-3">讀取資料失敗: ${appState.error}</div>`);
        return;
    }

    const ResId = document.getElementById("reservoir-select").value;
    let startDateStr = document.getElementById("obs-date").value;
    let days = document.getElementById('days').value;

    // 確保 startDate 是本地時間的 00:00
    const [year, month, day] = startDateStr.split('-').map(Number);
    const startDate = new Date(year, month - 1, day);

    let enddate = Utils.addHours(startDate, days * 24);
    let endDateStr = Utils.DateToYYYYMMDDHHMM_Dash(enddate);

    // 根據選擇的雨量來源決定要使用的資料
    const rainSource = document.querySelector('input[name="rainSource"]:checked').value;
    const sourceRainData = rainSource === 'grid' ? appState.gridRainData : appState.rainData;

    // 過濾取得指定日期+日數的資料
    let monthRainData = GetDataByDate(sourceRainData, startDateStr, endDateStr);
    let monthResInfData = GetDataByDate(appState.resInflowData, startDateStr, endDateStr);
    
    // 轉換為圖表格式並繪圖
    let chartData = ToChartData(monthRainData, monthResInfData);
    DrawChart(chartData, ResId, appState.missingInflowCount);
}

/**
 * 載入指定年份和水庫的資料
 * @param {string} year 
 * @param {string} resId 
 */
async function loadData(year, resId) {
    // 重設雨量來源選項的狀態
    const gridRainRadio = document.getElementById('rain-source-grid');
    const stationRainRadio = document.getElementById('rain-source-station');
    gridRainRadio.disabled = false;

    try {
        const { rainResult, gridRainResult, resInflowResult } = await ReadDataFromURL(year, resId);

        // 檢查必要的資料是否讀取成功
        if (rainResult.status === 'rejected' || resInflowResult.status === 'rejected') {
            const error = rainResult.reason || resInflowResult.reason;
            throw new Error(`無法讀取必要的資料檔案: ${error.message}`);
        }

        appState.rainData = rainResult.value;
        const resInflow = resInflowResult.value;

        // 處理網格雨量
        if (gridRainResult.status === 'fulfilled') {
            appState.gridRainData = gridRainResult.value;
        } else {
            // 網格雨量讀取失敗
            console.warn("網格雨量資料讀取失敗:", gridRainResult.reason.message);
            appState.gridRainData = [];
            
            // 停用網格雨量選項並切換回雨量站
            gridRainRadio.disabled = true;
            stationRainRadio.checked = true;

            // 顯示 Toast 提示
            showToast("網格雨量資料不存在，已切換回雨量站平均。");
        }

        appState.missingInflowCount = resInflow.filter(item => item.Value < 0).length;
        appState.resInflowData = interpolateMissingData(resInflow);
        appState.topPeaks = findTopPeaks(appState.resInflowData, 3, 24);
        
        appState.currentYear = year;
        appState.currentResId = resId;
        appState.error = null; // 清除舊的錯誤

        populatePeakFlowDropdown(appState.topPeaks);

    } catch (e) {
        console.error(`loadData() failed:`, e);
        appState.error = e.message; // 記錄錯誤訊息
        // 清空資料以觸發錯誤顯示
        appState.rainData = [];
        appState.gridRainData = [];
        gridRainRadio.disabled = true; // 發生錯誤時也禁用
        appState.resInflowData = [];
        appState.topPeaks = [];
        populatePeakFlowDropdown([]);
    }
}

/**
 * 處理日期或天數變更的事件
 */
async function handleDateChange() {
    setLoading(true);
    let startDateStr = document.getElementById("obs-date").value;
    const newYear = startDateStr.substring(0, 4);

    // 如果年份變更，則重新載入資料
    if (newYear !== appState.currentYear) {
        const resId = document.getElementById("reservoir-select").value;
        await loadData(newYear, resId);

        // 年份變更後，自動跳至該年度最大洪峰事件
        if (appState.topPeaks.length > 0) {
            const topPeak = appState.topPeaks[0];
            const peakDate = new Date(topPeak.ObsTime);
            peakDate.setDate(peakDate.getDate() - 1);
            const newStartDateStr = Utils.DateToYYYYMMDD_Dash(peakDate);
            document.getElementById("obs-date").value = newStartDateStr; // 更新UI上的日期
        }
    }

    drawFilteredChart();
    setLoading(false);
}

/**
 * 處理水庫變更的事件
 */
async function handleReservoirChange() {
    setLoading(true);
    const resId = document.getElementById("reservoir-select").value;
    let startDateStr = document.getElementById("obs-date").value;
    const year = startDateStr.substring(0, 4);

    await loadData(year, resId);

    // 如果沒有發生錯誤，才執行跳轉
    if (!appState.error) {
        // 水庫變更後，自動跳至最大洪峰事件
        if (appState.topPeaks.length > 0) {
            const topPeak = appState.topPeaks[0];
            const peakDate = new Date(topPeak.ObsTime);
            peakDate.setDate(peakDate.getDate() - 1);
            const newStartDateStr = Utils.DateToYYYYMMDD_Dash(peakDate);
            document.getElementById("obs-date").value = newStartDateStr;
        }
    }

    drawFilteredChart();
    setLoading(false);
}

/**
 * 設定 UI 的載入狀態
 * @param {boolean} isLoading 
 */
function setLoading(isLoading) {
    const queryBtn = document.getElementById("query-btn");
    const loadingSpinner = document.getElementById("loading-spinner");
    if (isLoading) {
        queryBtn.disabled = true;
        loadingSpinner.style.display = "block";
        queryBtn.textContent = "讀取中...";
    } else {
        queryBtn.disabled = false;
        loadingSpinner.style.display = "none";
        queryBtn.textContent = "請求資料";
    }
}

/**
 * 顯示 Toast 提示訊息
 * @param {string} message 
 */
function showToast(message) {
    const toastElement = document.getElementById('appToast');
    const toastBody = toastElement.querySelector('.toast-body');
    toastBody.textContent = message;
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
}

window.onload = () => {
    // 初始載入
    handleDateChange();

    // 事件監聽器
    document.getElementById("query-btn").addEventListener('click', handleDateChange);
    document.getElementById("reservoir-select").addEventListener('change', handleReservoirChange);
    document.getElementById("obs-date").addEventListener('change', handleDateChange);
    document.getElementById("days").addEventListener('change', handleDateChange);

    document.querySelectorAll('input[name="rainSource"]').forEach(radio => {
        radio.addEventListener('change', handleDateChange);
    });

    document.getElementById("peak-flow-select").addEventListener('change', (event) => {
        const selectedDateStr = event.target.value;
        if (selectedDateStr) {
            // 將開始日期設定為洪峰日期的前一天 00:00
            const peakDate = new Date(selectedDateStr);
            peakDate.setDate(peakDate.getDate() - 1);
            const newStartDateStr = Utils.DateToYYYYMMDD_Dash(peakDate);

            document.getElementById("obs-date").value = newStartDateStr;
            handleDateChange();
        }
    });

    // on window resize, plot chart again!
    // window.onresize = PlotRainfallRunoffMain;
};
