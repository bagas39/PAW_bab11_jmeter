/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.006, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.0, 500, 1500, "Simulasi CREATE-1"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi CREATE-0"], "isController": false}, {"data": [0.04, 500, 1500, "Login csrf extractor"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi login-0"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi login-1"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi UPDATE-0"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi CREATE"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi UPDATE-1"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi READ"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi DELETE-1"], "isController": false}, {"data": [0.0, 500, 1500, "CRUD csrf extractor"], "isController": false}, {"data": [0.05, 500, 1500, "Simulasi DELETE-0"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi UPDATE"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi DELETE"], "isController": false}, {"data": [0.0, 500, 1500, "Simulasi login"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 750, 0, 0.0, 23645.058666666682, 312, 54907, 20191.5, 40080.4, 46238.299999999945, 54562.25, 3.2333021499303762, 50.06575559846267, 3.569557153465453], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Simulasi CREATE-1", 50, 0, 0.0, 16292.34, 12361, 19559, 17125.5, 18642.3, 19301.25, 19559.0, 0.6238147519712546, 20.752208986519364, 0.5142451022744285], "isController": false}, {"data": ["Simulasi CREATE-0", 50, 0, 0.0, 18914.06, 17943, 29007, 18397.0, 19503.2, 21054.949999999986, 29007.0, 0.5168279169767633, 0.7533877262414207, 0.5492709819213595], "isController": false}, {"data": ["Login csrf extractor", 50, 0, 0.0, 10822.739999999998, 457, 20611, 10613.0, 19874.6, 20108.85, 20611.0, 1.592001783041997, 9.928245494634954, 0.18811739819148598], "isController": false}, {"data": ["Simulasi login-0", 50, 0, 0.0, 21548.219999999994, 1644, 34042, 23371.0, 31602.7, 33057.45, 34042.0, 0.7693491306354824, 1.1209657254962302, 0.7655925430835514], "isController": false}, {"data": ["Simulasi login-1", 50, 0, 0.0, 24976.239999999994, 4214, 33769, 25069.0, 32645.5, 33383.9, 33769.0, 0.6059798087527724, 18.993087853437725, 0.49945992049544913], "isController": false}, {"data": ["Simulasi UPDATE-0", 50, 0, 0.0, 20527.019999999997, 20025, 20907, 20575.5, 20801.6, 20877.05, 20907.0, 1.240633219195077, 1.8197569289365292, 1.3197235869187633], "isController": false}, {"data": ["Simulasi CREATE", 50, 0, 0.0, 35206.62, 30531, 48004, 35300.5, 37997.2, 40054.349999999984, 48004.0, 0.4580474353924092, 15.905393021876344, 0.8643945557626947], "isController": false}, {"data": ["Simulasi UPDATE-1", 50, 0, 0.0, 19845.18, 19307, 20603, 19627.0, 20559.5, 20585.35, 20603.0, 1.2661433274246643, 10.19220649214991, 1.046052006837174], "isController": false}, {"data": ["Simulasi READ", 50, 0, 0.0, 21450.960000000003, 13562, 33850, 19205.5, 30596.0, 32715.099999999995, 33850.0, 0.511629334779539, 4.079044813613433, 0.42269376681981435], "isController": false}, {"data": ["Simulasi DELETE-1", 50, 0, 0.0, 19927.479999999996, 18992, 20705, 20163.5, 20505.8, 20586.25, 20705.0, 1.2901228196924346, 34.086203990994946, 1.0633434177933738], "isController": false}, {"data": ["CRUD csrf extractor", 50, 0, 0.0, 19899.380000000005, 18455, 32704, 19261.5, 19682.2, 27919.54999999998, 32704.0, 0.4872392052154085, 4.0049730374004815, 0.40492242542803963], "isController": false}, {"data": ["Simulasi DELETE-0", 50, 0, 0.0, 9220.960000000001, 312, 18838, 8968.0, 17034.3, 18190.899999999998, 18838.0, 2.652660618600456, 3.865009416945196, 2.577536440925248], "isController": false}, {"data": ["Simulasi UPDATE", 50, 0, 0.0, 40372.399999999994, 39831, 40941, 40383.0, 40847.7, 40883.3, 40941.0, 0.8385322331790434, 7.979977160478299, 1.584760410377675], "isController": false}, {"data": ["Simulasi DELETE", 50, 0, 0.0, 29147.920000000006, 19304, 39057, 29142.5, 37348.3, 38406.1, 39057.0, 1.2798198013719668, 35.67872643531791, 2.2984263815654757], "isController": false}, {"data": ["Simulasi login", 50, 0, 0.0, 46524.36, 5858, 54907, 53048.0, 54702.0, 54785.45, 54907.0, 0.5941417622244668, 19.487733757649575, 1.0809434599845522], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 750, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
