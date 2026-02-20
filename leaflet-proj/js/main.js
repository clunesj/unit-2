var map;

function createMap(){
    //create the map
    map = L.map('map', {
        center: [43.7, -110],
        zoom: 5
    });

    //add OSM base tilelayer
    L.tileLayer('https://tiles.stadiamaps.com/tiles/stamen_terrain/{z}/{x}/{y}{r}.{ext}', {
	minZoom: 0,
	maxZoom: 18,
	attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
	ext: 'png'
}).addTo(map);// Add all scripts to the JS folder


    // call getData function
    getData(map);
};

function onEachFeature(feature, layer) {
    console.log("string");
    //no property named popupContent; instead, create html string with all properties
    var popupContent = "";
    if (feature.properties) {
        //loop to add feature property names and values to html string
        for (var property in feature.properties){
            popupContent += "<p>" + property + ": " + feature.properties[property] + "</p>";
            console.log(popupContent);
        }
        layer.bindPopup(popupContent);
    };
};

function getData(map){
    fetch("data/snotel_stations.geojson")
        .then(function(response){
            return response.json();
        })
        .then(function(json){
                 //create marker options
            var geojsonMarkerOptions = {
                radius: 8,
                fillColor: "#ff7800",
                color: "#000",
                weight: 1,
                opacity: 1,
                fillOpacity: 0.8
            };
            //create a Leaflet GeoJSON layer and add it to the map
            L.geoJson(json, {
                pointToLayer: function (feature, latlng){
                    return L.circleMarker(latlng, geojsonMarkerOptions);
                },
                onEachFeature: onEachFeature
            // L.geoJson(json, {
            //     onEachFeature: onEachFeature
            }).addTo(map);
        });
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

// //function to retrieve the data and place it on the map
// function getData(map){
//     //load the data
//     fetch("data/snotel_stations.geojson")
//         .then(function(response){
//             // console.log("string");
//             return response.json();
            
//         })
//         // .then(function(json){
//         //     //create a Leaflet GeoJSON layer and add it to the map
//         //     console.log(json);

//         // })
//             //Example 2.3 load the data    
//         .then(function(json){            
//             //create marker options
//             var geojsonMarkerOptions = {
//                 radius: 8,
//                 fillColor: "#ff7800",
//                 color: "#000",
//                 weight: 1,
//                 opacity: 1,
//                 fillOpacity: 0.8
//             };

//             // L.geoJson(json, {
// //                 pointToLayer: function (feature, latlng){
// //                     return L.circleMarker(latlng, geojsonMarkerOptions);
// //                 },
// //                 onEachFeature: onEachFeature

//             L.geoJson(json, {
//                 pointToLayer: function (feature, latlng){
//                     return L.circleMarker(latlng, geojsonMarkerOptions);
//                 },
//                 onEachFeature: onEachFeature
//             // L.geoJson(json, {
//             //     onEachFeature: onEachFeature
//             }).addTo(map);
//         }); 
// };

document.addEventListener('DOMContentLoaded',createMap)


