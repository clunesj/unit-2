var map;
var minValue;
var currentYear = 2015;


function createMap(){
    //create the map
    map = L.map('map', {
        center: [40, -110], // centering on colorado watersheds
        zoom: 7,
        zoomControl: false // removing the zoomer so we can add it back later

    });

    // adding the zoomer widget back
    L.control.zoom({
        position: 'topright'
    }).addTo(map);

    // introducing panes (in my ass)
    map.createPane('polygons');
    map.createPane('points');

    map.getPane('polygons').style.zIndex = 400;
    map.getPane('points').style.zIndex = 650;

    // adding collapsible buttons that pop out on click
    document.querySelectorAll(".collapsible").forEach(button => {
        button.addEventListener("click", function() {
            this.classList.toggle("active");
            var content = this.nextElementSibling;
            if(content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });

    // adding year slider
    document.getElementById("yearSlider").addEventListener("input", function(e){

        currentYear = e.target.value;
        // document.getElementById("yearLabel").innerHTML = currentYear;

        updateYear();

        // map.eachLayer(function(layer){
        //     if(layer.options && (layer.options.pane === "points" || layer.options.pane === "polygons")){
        //         map.removeLayer(layer);
        //     }

        // });

        

        getDischargeData(map);
    });

    //add OSM base tilelayer
    L.tileLayer('https://tiles.stadiamaps.com/tiles/stamen_terrain/{z}/{x}/{y}{r}.{ext}', {
	minZoom: 0,
	maxZoom: 18,
	attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
	ext: 'png'
}).addTo(map);// Add all scripts to the JS folder
   
    createSequenceControls();
    // call getDischargeData function
    getDischargeData(map);
     // call getData function
    // getData(map);
};

// function calcMinValue(data){
//     //create empty array to store all data values
//     var allValues = [];
//     //loop through each station
//     for(var station of data.features){
//         //loop through each year
//         for(var year = 1980; year <= 2025; year+=1){
//             //
//         }

// function createSequenceControls(){
//     var slider = "<input class='range-slider' type='range'></input>";
//     document.querySelector("#panel").insertAdjacentHTML('beforeend', slider);
//     document.querySelector(".range-slider").max = 2025;
//     document.querySelector(".range-slider").min = 1980;
//     document.querySelector(".range-slider").value = 2000;
//     document.querySelector(".range-slider").step = 1;
// };

function createLegend(){
    var legend = document.getElementById("legend");
    
    // polygon legend
    var polygonLegend = `
        <p><strong>April - July Discharge (cubic feet)</strong></p>
        <p><span style="background:#0a387d;width:15px;height:15px;display:inline-block;"></span> > 1000</p>
        <p><span style="background:#08519c;width:15px;height:15px;display:inline-block;"></span> > 500</p>
        <p><span style="background:#3182bd;width:15px;height:15px;display:inline-block;"></span> 301–500</p>
        <p><span style="background:#6baed6;width:15px;height:15px;display:inline-block;"></span> 151–300</p>
        <p><span style="background:#bdd7e7;width:15px;height:15px;display:inline-block;"></span> 0–150</p>
    `;

    // point legend
    var sweLegend = `
        <p><strong>Peak Snow Water Equivalent (inches)</strong></p>
        <svg height="50" width="180">
            <circle cx="15" cy="25" r="${getRadius(5)}" fill="#efefef" stroke="#515151" stroke-width="1"></circle>
            <text x="2" y="40" font-size="12">5</text>
            
            <circle cx="66" cy="25" r="${getRadius(15)}" fill="#efefef" stroke="#515151" stroke-width="1"></circle>
            <text x="36" y="40" font-size="12">15</text>
            
            <circle cx="140" cy="25" r="${getRadius(30)}" fill="#efefef" stroke="#515151" stroke-width="1"></circle>
            <text x="100" y="40" font-size="12">30</text>
        </svg>
    `;

    legend.innerHTML = polygonLegend + sweLegend;
}

createLegend();

function updateLayerVisibility(){
    var showSnotel = document.getElementById('snotel').checked;
    var showWatersheds = document.getElementById('watersheds').checked;

    if(dischargeLayer) map.removeLayer(dischargeLayer);
    if(sweLayer) map.removeLayer(sweLayer);

    if(showWatersheds && dischargeLayer) dischargeLayer.addTo(map);
    if(showSnotel && sweLayer) sweLayer.addTo(map);
}



function createSequenceControls(){

    // document.querySelector('#panel').insertAdjacentHTML(
    //     'beforeend',
    //     '<button class="step" id="reverse">◀</button>'
    // );

    // document.querySelector('#panel').insertAdjacentHTML(
    //     'beforeend',
    //     '<button class="step" id="forward">▶</button>'
    // );

    document.querySelector('#reverse').addEventListener('click', function(){

        currentYear--;

        if(currentYear < 2005){
            currentYear = 2025;
        }

        updateYear();
    });

    document.querySelector('#forward').addEventListener('click', function(){

        currentYear++;

        if(currentYear > 2025){
            currentYear = 1980;
        }

        updateYear();
    });

}

function updateYear(){

    document.getElementById("yearSlider").value = currentYear;
    document.getElementById("yearLabel").innerHTML = currentYear;

    map.eachLayer(function(layer){
        if(layer.options && (layer.options.pane === "points" || layer.options.pane === "polygons")){
            map.removeLayer(layer);
        }
    });

    getDischargeData(map);

}

function getRadius(value) {
    var minRadius = 3.5;
    var dotRadius = 1.0083 * Math.pow(value, 0.5714) * minRadius;

    return dotRadius;
    // return Math.sqrt(value) * 0.5;  
}

// function onEachFeature(feature, layer) {
//     console.log("string");
//     //no property named popupContent; instead, create html string with all properties
//     var popupContent = "";
//     if (feature.properties) {
//         //loop to add feature property names and values to html string
//         for (var property in feature.properties){
//             popupContent += "<p>" + property + ": " + feature.properties[property] + "</p>";
//             console.log(popupContent);
//         }
//         layer.bindPopup(popupContent);
//     };
// };

function onEachFeature(feature, layer) {
    var n = feature.properties;

    var popupContent =
        "<b>Snotel Site: " + n.station + "</b><br><br>" +
        "Peak SWE: " + n.SWE + " inches<br>" +
        "Water Year: " + n.water_year + "<br>" +
        "Hydrologic Unit: " + n.huc;

        layer.bindPopup(popupContent);
}

function onPolygons(feature, layer) {
    // console.log("strin")
    var p = feature.properties;
    
    var popupContent = 
        "<b>" + p.name + " Watershed</b><br><br>" +
        "HUC6: " + p.hu6 + "<br>" +
        "Area (sq km): " + p.areasqkm.toLocaleString() + " sq km<br>" +
        "April - July Discharge " + p.year_nu + " (cubic feet): " + p.dry_season_mean.toFixed(1);
        
        layer.bindPopup(popupContent);
    
}

// set variables to be called later
var sweLayer, dischargeLayer;

function getDischargeData(map){
    fetch("data/huc6_discharge_present.geojson")
        .then(response => response.json())
        .then(json => {
                
            function getColor(value) {
                return value > 1000 ? "#0a387d" :
                value > 500 ? "#08519c" :
                value > 300 ? "#3182bd" :
                value > 150 ? "#6baed6" :
                    "#bdd7e7";
            }

            var filtered = {
                type: "FeatureCollection",
                features: json.features.filter(function(feature){
                    return feature.properties.year_nu == currentYear;
                })
            };

            if(dischargeLayer) map.removeLayer(dischargeLayer);
            
            dischargeLayer = L.geoJson(filtered, {
                pane: 'polygons',
                style: function(feature) {
                    return {
                        // pane: 'polygons',
                        fillColor: getColor(feature.properties.dry_season_mean),
                        color: "#444",
                        weight: 1,
                        fillOpacity: 0.8
                    }; 
                },
                onEachFeature : onPolygons
            }).addTo(map)

            updateLayerVisibility();
            // .then(getData(map));
            getData(map);
        });
    }


function getData(map){
    fetch("data/snotel_peak_swe.geojson")
        .then(function(response){
            return response.json();
        })
        .then(function(json){
                 //create marker options
            // var geojsonMarkerOptions = {
            //     radius: 8,
            //     fillColor: "#ff7800",
            //     color: "#000",
            //     weight: 1,
            //     opacity: 1,
            //     fillOpacity: 0.8
            // };
            
            // adding function to determine marker size based on peak SWE value
            var filtered = {
                type: "FeatureCollection",
                features: json.features.filter(function(feature){
                    return feature.properties.water_year == currentYear;
                })

            };

            if(sweLayer) map.removeLayer(sweLayer);

            //create a Leaflet GeoJSON layer and add it to the map
            sweLayer = L.geoJson(filtered, {
                
                pointToLayer: function (feature, latlng){

                    var radius = getRadius(feature.properties.SWE);

                    return L.circleMarker(latlng, {
                        pane: 'points',
                        radius: radius,
                        fillColor: "#e1e1e1",
                        color: "#ffffff",
                        weight: 1,
                        opacity: 1,
                        fillOpacity: 0.7
                    // }, geojsonMarkerOptions);
                    });
                },
                onEachFeature: onEachFeature
            // L.geoJson(json, {
            //     onEachFeature: onEachFeature
            }).addTo(map);
            // pointsLayer.eachLayer(layer => layer.bringToFront());
            // createSequenceControls();
            updateLayerVisibility();
        });
    }


document.getElementById('snotel').addEventListener('change', updateLayerVisibility);
document.getElementById('watersheds').addEventListener('change', updateLayerVisibility);

document.addEventListener('DOMContentLoaded',createMap)


