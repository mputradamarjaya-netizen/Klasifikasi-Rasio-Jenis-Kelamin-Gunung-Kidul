var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Gunungkidul_KC_1 = new ol.format.GeoJSON();
var features_Gunungkidul_KC_1 = format_Gunungkidul_KC_1.readFeatures(json_Gunungkidul_KC_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gunungkidul_KC_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gunungkidul_KC_1.addFeatures(features_Gunungkidul_KC_1);
var lyr_Gunungkidul_KC_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gunungkidul_KC_1, 
                style: style_Gunungkidul_KC_1,
                popuplayertitle: 'Gunungkidul_KC',
                interactive: true,
                title: '<img src="styles/legend/Gunungkidul_KC_1.png" /> Gunungkidul_KC'
            });
var format_GunungKidul_2 = new ol.format.GeoJSON();
var features_GunungKidul_2 = format_GunungKidul_2.readFeatures(json_GunungKidul_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GunungKidul_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GunungKidul_2.addFeatures(features_GunungKidul_2);
var lyr_GunungKidul_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GunungKidul_2, 
                style: style_GunungKidul_2,
                popuplayertitle: 'Gunung Kidul',
                interactive: true,
    title: 'Gunung Kidul<br />\
    <img src="styles/legend/GunungKidul_2_0.png" /> 94.06 - 95.31<br />\
    <img src="styles/legend/GunungKidul_2_1.png" /> 95.31 - 96.3<br />\
    <img src="styles/legend/GunungKidul_2_2.png" /> 96.3 - 96.95<br />\
    <img src="styles/legend/GunungKidul_2_3.png" /> 96.95 - 97.39<br />\
    <img src="styles/legend/GunungKidul_2_4.png" /> 97.39 - 98.13<br />\
    <img src="styles/legend/GunungKidul_2_5.png" /> 98.13 - 98.5<br />\
    <img src="styles/legend/GunungKidul_2_6.png" /> 98.5 - 98.88<br />\
    <img src="styles/legend/GunungKidul_2_7.png" /> 98.88 - 100.36<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Gunungkidul_KC_1.setVisible(true);lyr_GunungKidul_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Gunungkidul_KC_1,lyr_GunungKidul_2];
lyr_Gunungkidul_KC_1.set('fieldAliases', {'WADMKC': 'WADMKC', });
lyr_GunungKidul_2.set('fieldAliases', {'WADMKC': 'Kecamatan', 'Rasio Jeni': 'Rasio Jenis Kelamin', });
lyr_Gunungkidul_KC_1.set('fieldImages', {'WADMKC': '', });
lyr_GunungKidul_2.set('fieldImages', {'WADMKC': 'TextEdit', 'Rasio Jeni': 'TextEdit', });
lyr_Gunungkidul_KC_1.set('fieldLabels', {'WADMKC': 'no label', });
lyr_GunungKidul_2.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'Rasio Jeni': 'inline label - visible with data', });
lyr_GunungKidul_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});