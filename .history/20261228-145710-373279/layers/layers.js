var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_driftomrden_2 = new ol.format.GeoJSON();
var features_driftomrden_2 = format_driftomrden_2.readFeatures(json_driftomrden_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_driftomrden_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_driftomrden_2.addFeatures(features_driftomrden_2);
var lyr_driftomrden_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_driftomrden_2, 
                style: style_driftomrden_2,
                popuplayertitle: 'driftområden',
                interactive: false,
    title: 'driftområden<br />\
    <img src="styles/legend/driftomrden_2_0.png" /> 1<br />\
    <img src="styles/legend/driftomrden_2_1.png" /> 2<br />\
    <img src="styles/legend/driftomrden_2_2.png" /> 3<br />\
    <img src="styles/legend/driftomrden_2_3.png" /> 4<br />' });
var format_vintervgytaperfastighet_3 = new ol.format.GeoJSON();
var features_vintervgytaperfastighet_3 = format_vintervgytaperfastighet_3.readFeatures(json_vintervgytaperfastighet_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vintervgytaperfastighet_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vintervgytaperfastighet_3.addFeatures(features_vintervgytaperfastighet_3);
var lyr_vintervgytaperfastighet_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vintervgytaperfastighet_3, 
                style: style_vintervgytaperfastighet_3,
                popuplayertitle: 'vinterväg yta per fastighet',
                interactive: true,
                title: '<img src="styles/legend/vintervgytaperfastighet_3.png" /> vinterväg yta per fastighet'
            });
var group_Vintervg = new ol.layer.Group({
                                layers: [lyr_vintervgytaperfastighet_3,],
                                fold: 'open',
                                title: 'Vinterväg'});
var group_omrden = new ol.layer.Group({
                                layers: [lyr_driftomrden_2,],
                                fold: 'close',
                                title: 'områden'});
var group_bakgrundskartor = new ol.layer.Group({
                                layers: [lyr_GoogleRoad_0,lyr_GoogleSatellite_1,],
                                fold: 'open',
                                title: 'bakgrundskartor'});

lyr_GoogleRoad_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(false);lyr_driftomrden_2.setVisible(true);lyr_vintervgytaperfastighet_3.setVisible(true);
var layersList = [group_bakgrundskartor,group_omrden,group_Vintervg];
lyr_driftomrden_2.set('fieldAliases', {'fid': 'fid', 'kommunnamn': 'kommunnamn', 'trakt': 'trakt', 'block': 'block', 'enhet': 'enhet', 'etikett': 'etikett', 'driftområde': 'driftområde', 'grönyteskötsel': 'grönyteskötsel', 'fastighetsnamn eget': 'fastighetsnamn eget', 'bolag': 'bolag', 'fastighetsnamn': 'fastighetsnamn', });
lyr_vintervgytaperfastighet_3.set('fieldAliases', {'etikett': 'etikett', 'driftområde': 'driftområde', 'fastighetsnamn eget': 'fastighetsnamn eget', 'bolag': 'bolag', 'fastighetsnamn': 'fastighetsnamn', 'area_m2': 'area_m2', });
lyr_driftomrden_2.set('fieldImages', {'fid': 'TextEdit', 'kommunnamn': 'TextEdit', 'trakt': 'TextEdit', 'block': 'TextEdit', 'enhet': 'TextEdit', 'etikett': 'TextEdit', 'driftområde': 'Range', 'grönyteskötsel': 'TextEdit', 'fastighetsnamn eget': 'TextEdit', 'bolag': 'TextEdit', 'fastighetsnamn': 'TextEdit', });
lyr_vintervgytaperfastighet_3.set('fieldImages', {'etikett': 'TextEdit', 'driftområde': 'Range', 'fastighetsnamn eget': 'TextEdit', 'bolag': 'TextEdit', 'fastighetsnamn': 'TextEdit', 'area_m2': 'TextEdit', });
lyr_driftomrden_2.set('fieldLabels', {'fid': 'no label', 'kommunnamn': 'no label', 'trakt': 'no label', 'block': 'no label', 'enhet': 'no label', 'etikett': 'no label', 'driftområde': 'no label', 'grönyteskötsel': 'no label', 'fastighetsnamn eget': 'no label', 'bolag': 'no label', 'fastighetsnamn': 'no label', });
lyr_vintervgytaperfastighet_3.set('fieldLabels', {'etikett': 'hidden field', 'driftområde': 'hidden field', 'fastighetsnamn eget': 'no label', 'bolag': 'no label', 'fastighetsnamn': 'no label', 'area_m2': 'inline label - always visible', });
lyr_vintervgytaperfastighet_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});