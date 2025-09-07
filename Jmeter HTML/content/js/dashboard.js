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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.6066044104410441, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.16666666666666666, 500, 1500, "04_03 click on sign in"], "isController": true}, {"data": [0.7359550561797753, 500, 1500, "03_03_01 click on fish"], "isController": false}, {"data": [0.29347826086956524, 500, 1500, "03_01_01 click on url"], "isController": false}, {"data": [0.7944444444444444, 500, 1500, "03_01_02 click on url"], "isController": false}, {"data": [0.7, 500, 1500, "04_04 click on categary"], "isController": true}, {"data": [0.4166666666666667, 500, 1500, "04_03_01 click on sign in"], "isController": false}, {"data": [0.2795414462081129, 500, 1500, "01_Open URL"], "isController": true}, {"data": [0.7241379310344828, 500, 1500, "03_06_01 click on sign out-1"], "isController": false}, {"data": [1.0, 500, 1500, "04_10 click on log out-0"], "isController": false}, {"data": [0.4, 500, 1500, "04_10 click on log out-1"], "isController": false}, {"data": [0.30654761904761907, 500, 1500, "02_01 Oprn URL"], "isController": true}, {"data": [0.7215909090909091, 500, 1500, "03_04 click on product id"], "isController": true}, {"data": [0.9655172413793104, 500, 1500, "03_06_01 click on sign out-0"], "isController": false}, {"data": [0.6, 500, 1500, "04_05 click on product id"], "isController": true}, {"data": [0.7359550561797753, 500, 1500, "03_03 click on fish"], "isController": true}, {"data": [0.6, 500, 1500, "04_03_02 click on sign in"], "isController": false}, {"data": [0.2722222222222222, 500, 1500, "03_02 Sign in"], "isController": true}, {"data": [0.43333333333333335, 500, 1500, "04_10 click on log out"], "isController": true}, {"data": [0.8183206106870229, 500, 1500, "02_02 Click on category"], "isController": true}, {"data": [0.9555555555555556, 500, 1500, "03_02_01 Sign in-0"], "isController": false}, {"data": [0.16666666666666666, 500, 1500, "04_01 open url"], "isController": true}, {"data": [0.6781609195402298, 500, 1500, "03_06_01 click on sign out"], "isController": false}, {"data": [0.7795031055900621, 500, 1500, "02_03 Click on Product Id"], "isController": true}, {"data": [0.7, 500, 1500, "03_02_01 Sign in-1"], "isController": false}, {"data": [0.7215909090909091, 500, 1500, "03_05 click on add to card"], "isController": true}, {"data": [0.7215909090909091, 500, 1500, "03_05_01 click on add to card"], "isController": false}, {"data": [0.7, 500, 1500, "04_08 click on continue"], "isController": true}, {"data": [0.2554347826086957, 500, 1500, "03_01 click on url"], "isController": true}, {"data": [0.7235294117647059, 500, 1500, "03_06_02 click on sign out"], "isController": false}, {"data": [0.7935126582278481, 500, 1500, "02_04 click on item id"], "isController": true}, {"data": [0.7, 500, 1500, "04_06 click on add to card"], "isController": true}, {"data": [0.6, 500, 1500, "04_09 click on confirm"], "isController": true}, {"data": [0.7215909090909091, 500, 1500, "03_04_01 click on product id"], "isController": false}, {"data": [0.27586206896551724, 500, 1500, "03_06click on sign out"], "isController": true}, {"data": [0.5833333333333334, 500, 1500, "04_02 click on"], "isController": true}, {"data": [0.5833333333333334, 500, 1500, "04_03_01 click on sign in-1"], "isController": false}, {"data": [0.6333333333333333, 500, 1500, "03_02_01 Sign in"], "isController": false}, {"data": [0.9166666666666666, 500, 1500, "04_03_01 click on sign in-0"], "isController": false}, {"data": [0.8392612859097127, 500, 1500, "02_Search"], "isController": true}, {"data": [0.7247191011235955, 500, 1500, "03_02_02 Sign in"], "isController": false}, {"data": [0.7, 500, 1500, "04_07 click on check out"], "isController": true}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 4847, 0, 0.0, 986.2273571281188, 0, 32481, 638.0, 2428.0, 3405.7999999999984, 5602.239999999971, 47.44239766654269, 194.07309550143884, 33.97033534884404], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["04_03 click on sign in", 6, 0, 0.0, 2171.5, 562, 4459, 2288.5, 4459.0, 4459.0, 4459.0, 0.08965125661178018, 0.8547803730986463, 0.19042137024474792], "isController": true}, {"data": ["03_03_01 click on fish", 89, 0, 0.0, 636.4494382022472, 163, 5255, 279.0, 1632.0, 2160.5, 5255.0, 0.9672441150259743, 3.839694655840416, 0.5950818285804335], "isController": false}, {"data": ["03_01_01 click on url", 92, 0, 0.0, 1786.673913043479, 713, 10522, 1149.0, 3570.2000000000003, 4523.249999999996, 10522.0, 0.97281407619672, 4.781501794947712, 0.5447296211312136], "isController": false}, {"data": ["03_01_02 click on url", 90, 0, 0.0, 497.688888888889, 165, 1787, 274.5, 1471.1000000000006, 1634.2000000000003, 1787.0, 1.008290387631638, 4.03204560413399, 0.602611051982971], "isController": false}, {"data": ["04_04 click on categary", 10, 0, 0.0, 425.2, 177, 611, 557.0, 611.0, 611.0, 611.0, 0.17606563726957408, 0.7090768438473863, 0.10832163230452313], "isController": true}, {"data": ["04_03_01 click on sign in", 6, 0, 0.0, 1300.6666666666667, 371, 2841, 1206.0, 2841.0, 2841.0, 2841.0, 0.0896499170738267, 0.47538969698328026, 0.1457686639921108], "isController": false}, {"data": ["01_Open URL", 2268, 0, 0.0, 1889.7455908289276, 692, 32481, 1170.0, 3799.600000000002, 4850.0, 8674.739999999976, 22.240091000019614, 109.30829213776501, 12.491569106817158], "isController": true}, {"data": ["03_06_01 click on sign out-1", 87, 0, 0.0, 582.3218390804597, 170, 2581, 227.0, 1376.4, 1600.3999999999999, 2581.0, 0.9266853423942567, 4.5682691488341876, 0.5719386097589553], "isController": false}, {"data": ["04_10 click on log out-0", 5, 0, 0.0, 249.8, 181, 299, 277.0, 299.0, 299.0, 299.0, 0.09604302727621974, 0.02157216432961967, 0.05927655589704187], "isController": false}, {"data": ["04_10 click on log out-1", 5, 0, 0.0, 1147.0, 180, 2129, 1562.0, 2129.0, 2129.0, 2129.0, 0.09620379812595002, 0.4742546610740192, 0.058530240461393414], "isController": false}, {"data": ["02_01 Oprn URL", 672, 0, 0.0, 1756.724702380954, 705, 14620, 989.0, 3826.0, 4490.0, 6026.889999999994, 6.883764763729116, 33.84537682721955, 3.8537510499790004], "isController": true}, {"data": ["03_04 click on product id", 88, 0, 0.0, 591.3863636363635, 173, 2786, 274.0, 1445.3000000000002, 1532.1499999999999, 2786.0, 0.9520100393785971, 3.944705661214245, 0.6154596153013977], "isController": true}, {"data": ["03_06_01 click on sign out-0", 87, 0, 0.0, 279.54022988505756, 168, 1147, 233.0, 360.6, 817.1999999999996, 1147.0, 0.9352927896451263, 0.21007552892419826, 0.5854713653930917], "isController": false}, {"data": ["04_05 click on product id", 10, 0, 0.0, 1056.0, 184, 2607, 859.0, 2607.0, 2607.0, 2607.0, 0.17733640716439086, 0.7450207261925873, 0.11464521635041675], "isController": true}, {"data": ["03_03 click on fish", 89, 0, 0.0, 636.4494382022472, 163, 5255, 279.0, 1632.0, 2160.5, 5255.0, 0.9672441150259743, 3.839694655840416, 0.5950818285804335], "isController": true}, {"data": ["04_03_02 click on sign in", 5, 0, 0.0, 1045.0, 180, 2689, 959.0, 2689.0, 2689.0, 2689.0, 0.08646629543803826, 0.439086656521288, 0.05167712188289005], "isController": false}, {"data": ["03_02 Sign in", 90, 0, 0.0, 1625.6333333333334, 507, 10104, 815.5, 3390.1000000000004, 3860.45, 10104.0, 0.9877410362500961, 10.094271822217587, 2.2052476143310247], "isController": true}, {"data": ["04_10 click on log out", 15, 0, 0.0, 1460.4, 191, 3781, 1353.0, 3505.0, 3781.0, 3781.0, 0.2859484911451284, 1.9083710825056712, 0.3496167098766609], "isController": true}, {"data": ["02_02 Click on category", 655, 0, 0.0, 509.9419847328243, 0, 4142, 249.0, 1430.0, 1781.0, 3234.9599999999714, 6.716708710186837, 25.568196384257266, 4.100805428228635], "isController": true}, {"data": ["03_02_01 Sign in-0", 90, 0, 0.0, 330.311111111111, 166, 3054, 270.0, 418.80000000000024, 1052.3500000000001, 3054.0, 1.0073085833883624, 0.22625095134699544, 0.9650094924843587], "isController": false}, {"data": ["04_01 open url", 12, 0, 0.0, 2788.6666666666665, 764, 4774, 2927.0, 4774.0, 4774.0, 4774.0, 0.17350066508588283, 0.8621096686860216, 0.09643632344861489], "isController": true}, {"data": ["03_06_01 click on sign out", 87, 0, 0.0, 862.1149425287355, 339, 2848, 443.0, 1716.4000000000005, 2192.7999999999984, 2848.0, 0.9248333705392735, 4.766865751666295, 1.1497196100551712], "isController": false}, {"data": ["02_03 Click on Product Id", 644, 0, 0.0, 531.504658385093, 169, 3533, 236.5, 1344.5, 1624.0, 3136.999999999992, 6.750877928612611, 27.06943825672205, 4.364337098380418], "isController": true}, {"data": ["03_02_01 Sign in-1", 90, 0, 0.0, 680.5888888888885, 167, 6150, 278.5, 1541.6, 1780.8500000000008, 6150.0, 1.00269613850576, 5.038939774170547, 0.6854368134316718], "isController": false}, {"data": ["03_05 click on add to card", 88, 0, 0.0, 569.4204545454544, 171, 2935, 293.0, 1366.1000000000004, 1701.4999999999998, 2935.0, 0.930006446635596, 4.364854475127611, 0.6030510552402693], "isController": true}, {"data": ["03_05_01 click on add to card", 88, 0, 0.0, 569.4204545454544, 171, 2935, 293.0, 1366.1000000000004, 1701.4999999999998, 2935.0, 0.9300162752848175, 4.364900604510579, 0.6030574285049989], "isController": false}, {"data": ["04_08 click on continue", 10, 0, 0.0, 494.00000000000006, 193, 939, 565.0, 939.0, 939.0, 939.0, 0.18832391713747645, 0.870814206685499, 0.23227842514124294], "isController": true}, {"data": ["03_01 click on url", 92, 0, 0.0, 2273.5652173913045, 878, 11130, 1440.0, 4777.1, 5304.249999999998, 11130.0, 0.9727832173747541, 8.586839901822911, 1.1134633990314462], "isController": true}, {"data": ["03_06_02 click on sign out", 85, 0, 0.0, 609.8588235294119, 163, 2998, 255.0, 1303.400000000001, 2344.8, 2998.0, 0.9044285075865591, 4.392307586160116, 0.5582019695260795], "isController": false}, {"data": ["02_04 click on item id", 632, 0, 0.0, 526.7721518987344, 0, 12039, 255.5, 1187.0, 1506.0, 2859.9599999999923, 6.578947368421052, 24.072025713326536, 4.141627749469104], "isController": true}, {"data": ["04_06 click on add to card", 10, 0, 0.0, 667.6, 180, 1471, 565.0, 1471.0, 1471.0, 1471.0, 0.18135654697134565, 0.8616207041167936, 0.11759838592673195], "isController": true}, {"data": ["04_09 click on confirm", 10, 0, 0.0, 2245.5999999999995, 193, 9071, 872.0, 9071.0, 9071.0, 9071.0, 0.1896633475580844, 1.0059195708866762, 0.1150204480796586], "isController": true}, {"data": ["03_04_01 click on product id", 88, 0, 0.0, 591.3863636363635, 173, 2786, 274.0, 1445.3000000000002, 1532.1499999999999, 2786.0, 0.952020338616325, 3.9447483366690106, 0.6154662735976633], "isController": false}, {"data": ["03_06click on sign out", 87, 0, 0.0, 1457.9770114942528, 503, 5097, 690.0, 3110.0000000000005, 3577.599999999998, 5097.0, 0.9219519949133683, 9.126494777592328, 1.7020739780374081], "isController": true}, {"data": ["04_02 click on", 12, 0, 0.0, 750.6666666666667, 196, 1788, 657.5, 1788.0, 1788.0, 1788.0, 0.18445930366612867, 0.7374769425870417, 0.11024325570670969], "isController": true}, {"data": ["04_03_01 click on sign in-1", 6, 0, 0.0, 915.1666666666667, 186, 1790, 917.5, 1790.0, 1790.0, 1790.0, 0.09004682434866129, 0.45726902989554563, 0.061555446332092686], "isController": false}, {"data": ["03_02_01 Sign in", 90, 0, 0.0, 1011.1888888888893, 335, 6458, 592.5, 1929.7, 2727.4500000000003, 6458.0, 1.000489128018142, 5.252567922095246, 1.6424045158188447], "isController": false}, {"data": ["04_03_01 click on sign in-0", 6, 0, 0.0, 385.33333333333337, 185, 1050, 287.0, 1050.0, 1050.0, 1050.0, 0.09211495946941783, 0.020689883474576273, 0.0868075545781135], "isController": false}, {"data": ["02_Search", 2193, 0, 0.0, 472.51117191062457, 0, 6537, 272.0, 1275.0, 1492.099999999998, 2979.0, 22.633681146855746, 75.2912744733773, 21.461939189398397], "isController": true}, {"data": ["03_02_02 Sign in", 89, 0, 0.0, 621.3483146067414, 168, 3646, 266.0, 1466.0, 1618.0, 3646.0, 0.9808675718568154, 4.929242699975753, 0.5862216347425497], "isController": false}, {"data": ["04_07 click on check out", 10, 0, 0.0, 596.0, 180, 1106, 567.0, 1106.0, 1106.0, 1106.0, 0.18569757293272177, 1.0160776378340235, 0.11678636422721955], "isController": true}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 4847, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
