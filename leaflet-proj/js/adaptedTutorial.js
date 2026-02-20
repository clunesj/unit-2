/* Map of GeoJSON data from MegaCities.geojson */
//declare map var in global scope
var map;
//function to instantiate the Leaflet map
function createMap(){
    //create the map
    map = L.map('map', {
        center: [20, 0],
        zoom: 2
    });

    //add OSM base tilelayer
    L.tileLayer('https://tiles.stadiamaps.com/tiles/stamen_terrain/{z}/{x}/{y}{r}.{ext}', {
	minZoom: 0,
	maxZoom: 18,
	attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
	ext: 'png'
}).addTo(map);

    //call getData function
    getData(map);
};

//added at Example 2.3 line 20...function to attach popups to each mapped feature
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

//function to retrieve the data and place it on the map
function getData(map){
    //load the data
    fetch("data/megacities.geojson")
        .then(function(response){
            // console.log("string");
            return response.json();
            
        })
        // .then(function(json){
        //     //create a Leaflet GeoJSON layer and add it to the map
        //     console.log(json);

        // })
            //Example 2.3 load the data    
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

            // L.geoJson(json, {
//                 pointToLayer: function (feature, latlng){
//                     return L.circleMarker(latlng, geojsonMarkerOptions);
//                 },
//                 onEachFeature: onEachFeature

            L.geoJson(json, {
                pointToLayer: function (feature, latlng){
                    return L.circleMarker(latlng, geojsonMarkerOptions);
                },
                onEachFeature: onEachFeature
            // L.geoJson(json, {
            //     onEachFeature: onEachFeature
            }).addTo(map);
        }); 
};

//function to retrieve the data and place it on the map
// function getData(){
//     //load the data
//     fetch("data/cities.geojson")
//         .then(function(response){
//             return response.json();
//         })
//         .then(function(json){
//             //create a Leaflet GeoJSON layer and add it to the map
//             L.geoJson(json).addTo(map);
//         })
// };

document.addEventListener('DOMContentLoaded',createMap)

// var map = L.map('map').setView([40, -100], 4);
// L. creates a map object that gets referenced in index.html.
// .setView centers and zooms the map on loadup

// L.tileLayer('https://tiles.stadiamaps.com/tiles/stamen_terrain/{z}/{x}/{y}{r}.{ext}', {
// 	minZoom: 0,
// 	maxZoom: 18,
// 	attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// 	ext: 'png'
// }).addTo(map);
// .tileLayer adds a tilset from a url to the map
// .addTo(map) adds the tile layer to the map

// var geojsonFeature = {
//     "type": "Feature",
//     "properties": {
//         "name": "Coors Field",
//         "amenity": "Baseball Stadium",
//         "popupContent": "This is where the Rockies play!"
//     },
//     "geometry": {
//         "type": "Point",
//         "coordinates": [-104.99404, 39.75621]
//     }
// };

    // //load the data
    // fetch("data/MegaCities.geojson")
    //     .then(function(response){
    //         return response.json();
    //     })
    //     .then(function(json){
    //         //create a Leaflet GeoJSON layer and add it to the map
    //         L.geoJson(json).addTo(map);
    //     })

////////////////////////// 
// function to retrieve the data and place it on the map: - jc
/* Map of GeoJSON data from MegaCities.geojson */
//declare map var in global scope
// var map;
// //function to instantiate the Leaflet map
// function createMap(){
//     //create the map
//     map = L.map('map', {
//         center: [20, 0],
//         zoom: 2
//     });

//     //add OSM base tilelayer
//     L.tileLayer('https://tiles.stadiamaps.com/tiles/stamen_terrain/{z}/{x}/{y}{r}.{ext}', {
// 	minZoom: 0,
// 	maxZoom: 18,
// 	attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// 	ext: 'png'
// }).addTo(map);

//     //call getData function
//     getData();
// };

// // function to retrieve the data and place it on the map
// function getData(){
//     //load the data
//     fetch("data/cities.geojson")
//         .then(function(response){
//             return response.json();
//         })
//         // .then(function(json){
//         //     //create a Leaflet GeoJSON layer and add it to the map
//         //     L.geoJson(json).addTo(map);
//         // })

//         //Example 2.3 load the data    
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
//             //create a Leaflet GeoJSON layer and add it to the map
//             L.geoJson(json, {
//                 pointToLayer: function (feature, latlng){
//                     return L.circleMarker(latlng, geojsonMarkerOptions);
//                 },
//                 onEachFeature: onEachFeature

//             }).addTo(map);
//         });
// };

// // // added at Example 2.3 line 20...function to attach popups to each mapped feature
// function onEachFeature(feature, layer) {
//     //no property named popupContent; instead, create html string with all properties
//     var popupContent = "";
//     if (feature.properties) {
//         //loop to add feature property names and values to html string
//         for (var property in feature.properties){
//             popupContent += "<p>" + property + ": " + feature.properties[property] + "</p>";
//         }
//         layer.bindPopup(popupContent);
//     };
// };
/////////////////////

// function onEachFeature(feature, layer) {
//     layer.bindPopup("Test popup");
// };


//function to retrieve the data and place it on the map
// function getData(map){
//     //load the data
//     fetch("data/cities.geojson")
//         .then(function(response){
//             return response.json();
//         })
//         .then(function(json){
//             //create a Leaflet GeoJSON layer and add it to the map
//             L.geoJson(json, {
//                 onEachFeature: onEachFeature
//             }).addTo(map);
//         })  
// };



document.addEventListener('DOMContentLoaded',createMap)



// L.geojsonFeature(geojsonFeature).addTo(map);

// var myLines = [{
//     "type": "LineString",
//     "coordinates": [[-100, 40], [-105, 45], [-110, 55]]
// }, {
//     "type": "LineString",
//     "coordinates": [[-105, 40], [-110, 45], [-115, 55]]
// }];

// var myLayer = L.geoJSON().addTo(map);
// // .geoJSON() lets you parse a GeoJSON and display it on the map
// myLayer.addData(geojsonFeature);
// // .addData() adds the geojsonFeature to the layer


// var myLines = [{
//     "type": "LineString",
//     "coordinates": [[-100, 40], [-105, 45], [-110, 55]]
// }, {
//     "type": "LineString",
//     "coordinates": [[-105, 40], [-110, 45], [-115, 55]]
// }];

// var myStyle = {
//     "color": "#ff7800",
//     "weight": 5,
//     "opacity": 0.65
// };

// // L.geoJSON(myLines, {
// //     style: myStyle
// // }).addTo(map);

// var states = [{
//     "type": "Feature",
//     "properties": {"party": "Republican"},
//     "geometry": {
//         "type": "Polygon",
//         "coordinates": [[
//             [-104.05, 48.99],
//             [-97.22,  48.98],
//             [-96.58,  45.94],
//             [-104.03, 45.94],
//             [-104.05, 48.99]
//         ]]
//     }
// }, {
//     "type": "Feature",
//     "properties": {"party": "Democrat"},
//     "geometry": {
//         "type": "Polygon",
//         "coordinates": [[
//             [-109.05, 41.00],
//             [-102.06, 40.99],
//             [-102.03, 36.99],
//             [-109.04, 36.99],
//             [-109.05, 41.00]
//         ]]
//     }
// }];

// L.geoJSON(states, {
//     // .geoJSON() lets you parse a GeoJSON and display it on the map
//     style: function(feature) {
//         switch (feature.properties.party) {
//             case 'Republican': return {color: "#ff0000"};
//             case 'Democrat':   return {color: "#0000ff"};
//         }
//     }
// }).addTo(map);
// // .addTo(map) adds the tile layer to the map

// var geojsonMarkerOptions = {
//     radius: 8,
//     fillColor: "#ff7800",
//     color: "#000",
//     weight: 1,
//     opacity: 1,
//     fillOpacity: 0.8
// };

// L.geoJSON(geojsonFeature, {
//     pointToLayer: function (feature, latlng) {
//         return L.circleMarker(latlng, geojsonMarkerOptions);
//     }
// }).addTo(map);
// // .addTo(map) adds the tile layer to the map

// function onEachFeature(feature, layer) {
//     // does this feature have a property named popupContent?
//     if (feature.properties && feature.properties.popupContent) {
//         layer.bindPopup(feature.properties.popupContent);
//     }
// }   

// var geojsonFeature = {
//     "type": "Feature",
//     "properties": {
//         "name": "Coors Field",
//         "amenity": "Baseball Stadium",
//         "popupContent": "This is where the Rockies play!"
//     },
//     "geometry": {
//         "type": "Point",
//         "coordinates": [-104.99404, 39.75621]
//     }
// };

// L.geoJSON(geojsonFeature, {
//     onEachFeature: onEachFeature
//     // onEachFeature will style or attach events to each feature
// }).addTo(map);
// .addTo(map) adds the tile layer to the map



