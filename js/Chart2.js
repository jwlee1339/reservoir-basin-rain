/*
 * Chart2.js
 * Copyright (c) 2025 多采科技有限公司.
 * All rights reserved.
 */

"use strict";
import { Utils } from "./utils.js";


/* plot Rainfall runoff Hydrograph
   rainfall runoff hydrograph
   input : json, example
 {
    "DateTime": ["2018-08-22T18:10:00", "2018-08-22T18:20:00", "2018-08-22T18:30:00", "2018-08-22T18:40:00", "2018-08-22T18:50:00", "2018-08-22T19:00:00", "2018-08-22T19:10:00", "2018-08-22T19:20:00", "2018-08-22T19:30:00", "2018-08-22T19:40:00", "2018-08-22T19:50:00", "2018-08-22T20:00:00", "2018-08-22T20:10:00", "2018-08-22T20:20:00", "2018-08-22T20:30:00", "2018-08-22T20:40:00", "2018-08-22T20:50:00", "2018-08-22T21:00:00", "2018-08-22T21:10:00", "2018-08-22T21:20:00", "2018-08-22T21:30:00", "2018-08-22T21:40:00", "2018-08-22T21:50:00", "2018-08-22T22:00:00", "2018-08-22T22:10:00", "2018-08-22T22:20:00", "2018-08-22T22:30:00", "2018-08-22T22:40:00", "2018-08-22T22:50:00", "2018-08-22T23:00:00", "2018-08-22T23:10:00", "2018-08-22T23:20:00", "2018-08-22T23:30:00", "2018-08-22T23:40:00", "2018-08-22T23:50:00", "2018-08-23T00:00:00", "2018-08-23T00:10:00", "2018-08-23T00:20:00", "2018-08-23T00:30:00", "2018-08-23T00:40:00", "2018-08-23T00:50:00", "2018-08-23T01:00:00", "2018-08-23T01:10:00", "2018-08-23T01:20:00", "2018-08-23T01:30:00", "2018-08-23T01:40:00", "2018-08-23T01:50:00", "2018-08-23T02:00:00", "2018-08-23T02:10:00", "2018-08-23T02:20:00", "2018-08-23T02:30:00", "2018-08-23T02:40:00", "2018-08-23T02:50:00", "2018-08-23T03:00:00", "2018-08-23T03:10:00", "2018-08-23T03:20:00", "2018-08-23T03:30:00", "2018-08-23T03:40:00", "2018-08-23T03:50:00", "2018-08-23T04:00:00", "2018-08-23T04:10:00", "2018-08-23T04:20:00", "2018-08-23T04:30:00", "2018-08-23T04:40:00", "2018-08-23T04:50:00", "2018-08-23T05:00:00", "2018-08-23T05:10:00", "2018-08-23T05:20:00", "2018-08-23T05:30:00", "2018-08-23T05:40:00", "2018-08-23T05:50:00", "2018-08-23T06:00:00", "2018-08-23T06:10:00", "2018-08-23T06:20:00", "2018-08-23T06:30:00", "2018-08-23T06:40:00", "2018-08-23T06:50:00", "2018-08-23T07:00:00", "2018-08-23T07:10:00", "2018-08-23T07:20:00", "2018-08-23T07:30:00", "2018-08-23T07:40:00", "2018-08-23T07:50:00", "2018-08-23T08:00:00", "2018-08-23T08:10:00", "2018-08-23T08:20:00", "2018-08-23T08:30:00", "2018-08-23T08:40:00", "2018-08-23T08:50:00", "2018-08-23T09:00:00", "2018-08-23T09:10:00", "2018-08-23T09:20:00", "2018-08-23T09:30:00", "2018-08-23T09:40:00", "2018-08-23T09:50:00", "2018-08-23T10:00:00", "2018-08-23T10:10:00", "2018-08-23T10:20:00", "2018-08-23T10:30:00", "2018-08-23T10:40:00", "2018-08-23T10:50:00", "2018-08-23T11:00:00", "2018-08-23T11:10:00", "2018-08-23T11:20:00", "2018-08-23T11:30:00", "2018-08-23T11:40:00", "2018-08-23T11:50:00", "2018-08-23T12:00:00", "2018-08-23T12:10:00", "2018-08-23T12:20:00", "2018-08-23T12:30:00", "2018-08-23T12:40:00", "2018-08-23T12:50:00", "2018-08-23T13:00:00", "2018-08-23T13:10:00", "2018-08-23T13:20:00", "2018-08-23T13:30:00", "2018-08-23T13:40:00", "2018-08-23T13:50:00", "2018-08-23T14:00:00", "2018-08-23T14:10:00", "2018-08-23T14:20:00", "2018-08-23T14:30:00", "2018-08-23T14:40:00", "2018-08-23T14:50:00", "2018-08-23T15:00:00", "2018-08-23T15:10:00", "2018-08-23T15:20:00", "2018-08-23T15:30:00", "2018-08-23T15:40:00", "2018-08-23T15:50:00", "2018-08-23T16:00:00", "2018-08-23T16:10:00", "2018-08-23T16:20:00", "2018-08-23T16:30:00", "2018-08-23T16:40:00", "2018-08-23T16:50:00", "2018-08-23T17:00:00", "2018-08-23T17:10:00", "2018-08-23T17:20:00", "2018-08-23T17:30:00", "2018-08-23T17:40:00", "2018-08-23T17:50:00", "2018-08-23T18:00:00"],
    "Rain": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 3.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 3.0, 6.0, 0.0, 3.0, 0.0, 0.0, 0.0, 3.0, 9.0, 0.0, 0.0, 0.0, 0.0, 0.0, 3.0, 0.0, 9.0, 0.0, 3.0, 3.0, 15.0, 27.0, 6.0, 6.0, 3.0, 3.0, 15.0, 27.0, 15.0, 18.0, 48.0, 9.0, 6.0, 18.0, 6.0, 3.0, 0.0, 6.0, 3.0, 0.0, 0.0, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 39.6, 39.6, 39.6, 39.6, 39.6, 39.6, 47.4, 47.4, 47.4, 47.4, 47.4, 47.4, 54.6, 54.6, 54.6, 54.6, 54.6, 54.6, 54.0, 54.0, 54.0, 54.0, 54.0, 54.0, 9.0, 9.0, 9.0, 9.0, 9.0, 9.0, 11.4, 11.4, 11.4, 11.4, 11.4, 11.4, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0, 16.2, 16.2, 16.2, 16.2, 16.2, 16.2, 22.8, 22.8, 22.8, 22.8, 22.8, 22.8, 23.4, 23.4, 23.4, 23.4, 23.4, 23.4],
    "Runoff": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0003, 0.0002, 0.0002, 0.0002, 0.0001, 0.0001, 0.0001, 0.0001, 0.0001, 9.5748, 8.5648, 7.6978, 6.9489, 6.2982, 5.7297, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0004, 0.002, 0.0014, 0.0019, 0.0013, 0.001, 0.0007, 0.0016, 0.0063, 0.004, 0.0027, 0.0019, 0.0014, 0.0011, 0.0021, 0.0016, 0.0064, 0.004, 0.0045, 0.0048, 0.0146, 0.0341, 0.0205, 0.0153, 0.0105, 0.0082, 0.0173, 0.0356, 0.0302, 0.0315, 0.0708, 0.0381, 0.0236, 0.0302, 0.0207, 0.0136, 0.0077, 0.0091, 0.0077, 0.0048, 0.0031, 0.0039, 0.0044, 0.0047, 0.0049, 0.0051, 0.0052, 0.0078, 0.0095, 0.0106, 0.0113, 0.0119, 0.0122, 0.0499, 0.0713, 0.0792, 0.0816, 0.0823, 0.0824, 0.0938, 0.0976, 0.0986, 0.0989, 0.099, 0.099, 0.1098, 0.1131, 0.1139, 0.1141, 0.1142, 0.1142, 0.1133, 0.113, 0.1129, 0.1129, 0.1129, 0.1129, 0.0502, 0.0311, 0.0239, 0.0208, 0.0193, 0.0186, 0.0207, 0.0218, 0.0224, 0.0227, 0.0228, 0.0229, 0.0147, 0.0107, 0.0085, 0.0073, 0.0066, 0.0062, 0.0171, 0.0249, 0.0293, 0.0314, 0.0324, 0.0328, 0.0409, 0.0446, 0.0461, 0.0467, 0.0469, 0.047, 0.0478, 0.0481, 0.0482, 0.0483, 0.0483]
    }

   output
     chart on DOM
*/
export class Chart2 {
    /**
     * 繪製觀測集水區降雨逕流歷線圖
     * @param {@param {{"DateTime":string[], Rain:number[], Runoff:number[]}} json 
     * @param {string} dom html id, ex. "#chart-id"
     * @param {number} timeInterv 資料的時間間隔(分鐘), ex.10 or 60
     */
    constructor(json, dom, timeInterv) {
        this.json = json;
        this.DOM = dom;
        // 10min rain or 1h rain
        this.timeInterv = timeInterv;  // default 10min 
        // 將mm/h轉換為mm
        this.timeIntervFactor = Math.floor(60.0 / timeInterv);  // 6(10min) or 1 (hourly)
        // console.log('timeIntervFactor=',this.timeIntervFactor)
    }
    /**
     * 列表
     */
    ShowSubResultsTable() {
        // table title
        let title = "降雨逕流模擬結果";

        $("#table-title").text(title);

        // table
        let tr = this.GenSubResultsTable();
        $("#SubResults-Table").html(tr);
    };


    /**prepare rainfall data
     * 
     *  */
    PrepareRainfallData() {
        let array = [];

        if (this.json !== null && this.json.Rain.length > 0) {
            let n = this.json.Rain.length;
            for (let i = 0; i < n; i++) {

                let s = this.json.DateTime[i].replace('T', ' ')
                let tm = Utils.StringToDateTime(s);
                tm = Utils.addHours(tm, Utils.Taiwan_UTC);

                // rainfall
                let rain = +this.json.Rain[i] / this.timeIntervFactor; // mm/hr -> mm
                array.push([tm, rain]);
            }
        }
        return array;
    }

    // prepare runoff data
    PrepareRunoffData() {
        let array = [];

        if (this.json !== null && this.json.Runoff.length > 0) {
            let n = this.json.Runoff.length;
            for (let i = 0; i < n; i++) {
                let s = this.json.DateTime[i].replace('T', ' ')
                let tm = Utils.StringToDateTime(s);
                tm = Utils.addHours(tm, Utils.Taiwan_UTC);

                // runoff
                let runoff = this.json.Runoff[i];
                array.push([tm, +runoff]);
            }
        }
        return array;
    }

    // find min. and max. of runoff
    static FindMinMax(array) {
        let min = 9999;
        let max = -9999;

        for (let i = 0; i < array.length; i++) {
            min = Math.min(min, array[i]);
            max = Math.max(max, array[i]);
        }
        return [min, max];
    }


    // -------------------------------
    // Plot Rainfall runoff hydrograph
    // -------------------------------

    plotRainfallRunoff() {

        // console.log('plotRainfallRunoff() : ', this.json);

        let rain = [];
        let runoff = [];
        let qcac = [];
        let qb = [];

        let QcacMax = undefined;
        // prepare rainfall runoff data
        rain = this.PrepareRainfallData();
        runoff = this.PrepareRunoffData();
        
        // find max Runoff values
        let a = Chart2.FindMinMax(this.json.Runoff);
        let Ymin = a[0];
        let Ymax = a[1];
        // 計算流量的最大值與最小值
        if (QcacMax !== undefined) {
            Ymax = Math.max(Ymax, QcacMax[1])
        }
        //console.log('min = ', Ymin, '  max = ', Ymax);
        let Ygold = (Ymax - Ymin) / 0.618;
        let Ymax_Gold = Ymin + Ygold;

        // 3600000 * 0.1 -> for hourly (426h 剛好, 85h 太鬆), 600000 * 0.8 -> for 10min.
        // 426 -> 0.1, 85 -> 0.5 47 ->0.9
        // y=-0.00211 * (x - 47)+ 0.9
        let barFactor = 0.9 - 0.00211 * (this.json.Runoff.length - 47);

        // 動態計算Bar寬度，使其能適應不同時間間隔的資料
        // 1000 * 60 * timeInterv (ms) * 0.7 (bar寬度佔時間間隔的70%)
        const BarWidth = 1000 * 60 * this.timeInterv * 0.7;


        //-----雨量最小值、最大值
        let r = Chart2.FindMinMax(this.json.Rain);
        // RainAxisMax : 降雨軸最大值
        let RainAxisMax = r[1] * 1.0;
        RainAxisMax = this.timeIntervFactor === 6 ? Math.max(RainAxisMax, 80) : Math.max(RainAxisMax * 2, 120);
        // console.log({ BarWidth }, "this.timeIntervFactor:", this.timeIntervFactor, " RainAxisMax=", RainAxisMax);

        let dataset = [
            {
                label: "觀測流量",
                color: "#0033ff",  // Green
                data: runoff,
                yaxis: 1,
                points: { show: true },
                lines: {
                    show: true,
                    lineWidth: 2,
                },
            },

            {
                label: "降雨",
                color: "#005548",  // Blue
                yaxis: 2,
                bars: {
                    show: true,
                    align: "#009688",
                    barWidth: BarWidth,
                    fillColor: { colors: [{ opacity: 0.5 }, { opacity: 1 }] },
                    lineWidth: 1
                },
                data: rain
            }
        ];
      
        let barOptions = {
            series: {},
            xaxis: {
                mode: "time",
                axisLabel: "日期時間",
                timeformat: "%m/%d %h:%M",
                minTickSize: [1, "hour"],
            },
            yaxes: [
                {
                    position: "left",
                    min: Ymin,
                    max: Ymax_Gold,
                    axisLabel: "逕流量(cms)",
                },
                {
                    position: "right",
                    clolor: "black",
                    min: 0.0,
                    max: RainAxisMax,
                    // tickSize: userTickSize,
                    axisLabel: "降雨(mm)",
                    transform: function (v) {
                        return -v;
                    },
                    inverseTransform: function (v) {
                        return -v;
                    },
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: "Verdana, Arial",
                    axisLabelPadding: 3,
                },
            ],
            grid: {
                hoverable: true
            },

            legend: {
                position: "nw",
                noColumns: 5,
                margin: [0, -22],
                show: true,
            },
            tooltip: false,
            tooltipOpts: {
                content: "(%x, %y.2)",
            }
        };

        let placeholder = $(this.DOM);
        let plot = $.plot(this.DOM, dataset, barOptions);
        $(this.DOM).UseTooltip();

    }; // end of function

}


function showTooltip(x, y, contents) {
    $('<div id="tooltip">' + contents + '</div>').css({
        position: 'absolute',
        display: 'none',
        top: y + 5,
        left: x + 20,
        border: '2px solid #4572A7',
        padding: '1px',
        'font-size': '9px',
        'background-color': '#fff',
        opacity: 0.80
    }).appendTo("body").fadeIn(200);
}


// tool tip for flot chart

$.fn.UseTooltip = function () {
    var previousPoint = null;
    var Taiwan_UTC = 8 * 3600 * 1000;
    var plot = $(this).data('plot'); // 獲取 flot plot 物件

    $(this).bind("plothover", function (event, pos, item) {

        if (item) {
            if (previousPoint !== item.dataIndex) {
                previousPoint = item.dataIndex;
                $("#tooltip").remove();

                const allSeries = plot.getData();
                const { datapoint, seriesIndex, dataIndex } = item;

                // 獲取時間戳
                const timestamp = datapoint[0];
                const time = new Date(timestamp - Taiwan_UTC);
                let timeStr = Utils.DateToYYYYMMDDHHMM_Dash(time);

                // 安全地獲取流量和降雨資料
                // 透過時間戳在另一個 series 中找到對應的點
                const runoffSeries = allSeries.find(s => s.label === "觀測流量");
                const rainSeries = allSeries.find(s => s.label === "降雨");

                // 找到與當前時間戳匹配的資料點
                const runoffPoint = runoffSeries ? runoffSeries.data.find(p => p[0] === timestamp) : null;
                const rainPoint = rainSeries ? rainSeries.data.find(p => p[0] === timestamp) : null;

                const runoffValue = runoffPoint ? runoffPoint[1] : null;
                const rainValue = rainPoint ? rainPoint[1] : null;

                // 檢查值是否有效，如果無效則顯示 N/A
                const runoffStr = (runoffValue !== null && runoffValue !== undefined) ? runoffValue.toFixed(2) : 'N/A';
                const rainStr = (rainValue !== null && rainValue !== undefined) ? rainValue.toFixed(2) : 'N/A';

                let html = `<div class='fs-6' style='padding: 5px;'>
                                <strong>${timeStr}</strong><br>
                                觀測流量: ${runoffStr} cms<br>
                                降雨: ${rainStr} mm
                            </div>`;

                showTooltip(item.pageX, item.pageY, html);
            }
        }
        else {
            $("#tooltip").remove();
            previousPoint = null;
        }
    });
}