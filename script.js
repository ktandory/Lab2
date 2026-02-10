// Mapbox token set to access Mapbox API
mapboxgl.accessToken = 'pk.eyJ1Ijoia3RhbmRvcnkiLCJhIjoiY21rYmZhc2dqMDNqNzNlcHkwM2Z3cnAwMiJ9.GPIGSEiM53gRImZ-15RKkg'; // Add default public map token from your Mapbox account
const map = new mapboxgl.Map({
    container: 'my-map', // Map container ID
    style: 'mapbox://styles/ktandory/cmlg5w4sy004801qvae4m7p8q', // Custom style URL from Mapbox
    center: [-79.385247, 43.654591], // Starting position
    zoom: 12 // Zoom set to the neighborhood scale
});

map.on('load', () => {

    // Cafe locations provided using GeoJSON data downloaded from geojson.io
    map.addSource('Cafe_Locations', {
        type: 'geojson',
        data: {
            "type": "FeatureCollection",
            "features":[{"type":"Feature","properties":{},"geometry":{"coordinates":[-79.39257352696718,43.656056061852865],"type":"Point"}},
{"type":"Feature","properties":{"name": "Project Seoul"},"geometry":{"coordinates":[-79.39859089691872,43.65552668842611],"type":"Point"}},
{"type":"Feature","properties":{"name": "Nabulu Coffee"},"geometry":{"coordinates":[-79.38565072883644,43.666129491859635],"type":"Point"}},
{"type":"Feature","properties":{"name": "Black Wolf Coffee"},"geometry":{"coordinates":[-79.38481099999917,43.65913530473054],"type":"Point"}},
{"type":"Feature","properties":{"name": "Boxcar Social Laneway"},"geometry":{"coordinates":[-79.40906445767158,43.65575707090056],"type":"Point"}},
{"type":"Feature","properties":{"name": "Library Coffee"},"geometry":{"coordinates":[-79.39078954232755,43.65431702268074],"type":"Point"}},
{"type":"Feature","properties":{"name": "FIKA Cafe"},"geometry":{"coordinates":[-79.40046554232721,43.65356426063727],"type":"Point"}}]
    }
    });

    // Tim Hortons locations provided using GeoJSON data downloaded from geojson.io
    map.addSource('Tim_Hortons', {
        type: 'geojson',
        data: {
            "type": "FeatureCollection",
            "features": [
                    {"type":"Feature","properties":{"name": "Tim Hortons"},"geometry":{"coordinates":[-79.3977742711634,43.6683627728419],"type":"Point"}},
{"type":"Feature","properties":{"name": "Tim Hortons"},"geometry":{"coordinates":[-79.39119,43.659057019125726],"type":"Point"}},
{"type":"Feature","properties":{"name": "Tim Hortons"},"geometry":{"coordinates":[-79.38514600000043,43.6586022575122],"type":"Point"}}
            ]
    }
    });

    // Cafe locations visualized on map using circle symbology
    map.addLayer({
        'id': 'Cafe_Locations',
        'type': 'circle',
        'source': 'Cafe_Locations',
        'paint': {
            'circle-radius': 10,
            'circle-color': '#b422b2'
        }
    });

    // Cafe locations labeled using 'name' property which was manually added in the Cafe_Locations GeoJSON's feature properties 
    map.addLayer({
    'id': 'Cafe_Labels',
    'type': 'symbol',
    'source': 'Cafe_Locations',
    'layout': {
        'text-field': ['get', 'name'],
        'text-variable-anchor': ['bottom', 'top', 'left', 'right'],
        'text-radial-offset': 0.5,
        'text-justify': 'auto',
        'text-size': 16
    },
    'paint': {
        'text-color': '#000000'
    }
});

    // Tim Hortons locations visualized on map using circle symbology
    map.addLayer({
        'id': 'Tim_Hortons',
        'type': 'circle',
        'source': 'Tim_Hortons',
        'paint': {
            'circle-radius': 10,
            'circle-color': '#691258'
        }
    });

    // Tim Hortons locations labeled using 'name' property which was manually added in the Tim_Hortons GeoJSON's feature properties
    map.addLayer({
    'id': 'Tim_Hortons_labels',
    'type': 'symbol',
    'source': 'Tim_Hortons',
    'layout': {
        'text-field': ['get', 'name'],
        'text-variable-anchor': ['bottom', 'top', 'left', 'right'],
        'text-radial-offset': 0.5,
        'text-justify': 'auto',
        'text-size': 16
    },
    'paint': {
        'text-color': '#000000'
    }
});
});