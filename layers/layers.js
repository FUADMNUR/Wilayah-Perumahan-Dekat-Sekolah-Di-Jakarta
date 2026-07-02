ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32748").setExtent([693726.829109, 9311180.849916, 711480.657072, 9322073.725542]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_JAKARTAPUSAT_1 = new ol.format.GeoJSON();
var features_JAKARTAPUSAT_1 = format_JAKARTAPUSAT_1.readFeatures(json_JAKARTAPUSAT_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32748'});
var jsonSource_JAKARTAPUSAT_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JAKARTAPUSAT_1.addFeatures(features_JAKARTAPUSAT_1);
var lyr_JAKARTAPUSAT_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JAKARTAPUSAT_1, 
                style: style_JAKARTAPUSAT_1,
                popuplayertitle: 'JAKARTA PUSAT',
                interactive: true,
                title: '<img src="styles/legend/JAKARTAPUSAT_1.png" /> JAKARTA PUSAT'
            });
var format_AREASEKOLAH_2 = new ol.format.GeoJSON();
var features_AREASEKOLAH_2 = format_AREASEKOLAH_2.readFeatures(json_AREASEKOLAH_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32748'});
var jsonSource_AREASEKOLAH_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREASEKOLAH_2.addFeatures(features_AREASEKOLAH_2);
var lyr_AREASEKOLAH_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREASEKOLAH_2, 
                style: style_AREASEKOLAH_2,
                popuplayertitle: 'AREA SEKOLAH',
                interactive: true,
                title: '<img src="styles/legend/AREASEKOLAH_2.png" /> AREA SEKOLAH'
            });
var format_TARGETPERUMAHAN_3 = new ol.format.GeoJSON();
var features_TARGETPERUMAHAN_3 = format_TARGETPERUMAHAN_3.readFeatures(json_TARGETPERUMAHAN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32748'});
var jsonSource_TARGETPERUMAHAN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TARGETPERUMAHAN_3.addFeatures(features_TARGETPERUMAHAN_3);
var lyr_TARGETPERUMAHAN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TARGETPERUMAHAN_3, 
                style: style_TARGETPERUMAHAN_3,
                popuplayertitle: 'TARGET PERUMAHAN',
                interactive: true,
                title: '<img src="styles/legend/TARGETPERUMAHAN_3.png" /> TARGET PERUMAHAN'
            });
var format_PERUMAHANYANGMEMENUHISYARAT_4 = new ol.format.GeoJSON();
var features_PERUMAHANYANGMEMENUHISYARAT_4 = format_PERUMAHANYANGMEMENUHISYARAT_4.readFeatures(json_PERUMAHANYANGMEMENUHISYARAT_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32748'});
var jsonSource_PERUMAHANYANGMEMENUHISYARAT_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PERUMAHANYANGMEMENUHISYARAT_4.addFeatures(features_PERUMAHANYANGMEMENUHISYARAT_4);
var lyr_PERUMAHANYANGMEMENUHISYARAT_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PERUMAHANYANGMEMENUHISYARAT_4, 
                style: style_PERUMAHANYANGMEMENUHISYARAT_4,
                popuplayertitle: 'PERUMAHAN YANG MEMENUHI SYARAT',
                interactive: true,
                title: '<img src="styles/legend/PERUMAHANYANGMEMENUHISYARAT_4.png" /> PERUMAHAN YANG MEMENUHI SYARAT'
            });
var format_TITIKSEKOLAHSDSMPSMASMK_5 = new ol.format.GeoJSON();
var features_TITIKSEKOLAHSDSMPSMASMK_5 = format_TITIKSEKOLAHSDSMPSMASMK_5.readFeatures(json_TITIKSEKOLAHSDSMPSMASMK_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32748'});
var jsonSource_TITIKSEKOLAHSDSMPSMASMK_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TITIKSEKOLAHSDSMPSMASMK_5.addFeatures(features_TITIKSEKOLAHSDSMPSMASMK_5);
var lyr_TITIKSEKOLAHSDSMPSMASMK_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TITIKSEKOLAHSDSMPSMASMK_5, 
                style: style_TITIKSEKOLAHSDSMPSMASMK_5,
                popuplayertitle: 'TITIK SEKOLAH (SD, SMP, SMA-SMK)',
                interactive: true,
                title: '<img src="styles/legend/TITIKSEKOLAHSDSMPSMASMK_5.png" /> TITIK SEKOLAH (SD, SMP, SMA-SMK)'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_JAKARTAPUSAT_1.setVisible(true);lyr_AREASEKOLAH_2.setVisible(true);lyr_TARGETPERUMAHAN_3.setVisible(true);lyr_PERUMAHANYANGMEMENUHISYARAT_4.setVisible(true);lyr_TITIKSEKOLAHSDSMPSMASMK_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_JAKARTAPUSAT_1,lyr_AREASEKOLAH_2,lyr_TARGETPERUMAHAN_3,lyr_PERUMAHANYANGMEMENUHISYARAT_4,lyr_TITIKSEKOLAHSDSMPSMASMK_5];
lyr_JAKARTAPUSAT_1.set('fieldAliases', {'KAB_NAME': 'KAB_NAME', });
lyr_AREASEKOLAH_2.set('fieldAliases', {'addr_full': 'addr_full', 'name': 'name', 'type': 'type', 'type_id': 'type_id', 'name_id': 'name_id', 'operator': 'operator', 'SDT': 'SDT', 'SDN': 'SDN', 'Alamat': 'Alamat', 'KAB_NAME': 'KAB_NAME', 'KAB_NAME_2': 'KAB_NAME_2', });
lyr_TARGETPERUMAHAN_3.set('fieldAliases', {'osm_id': 'osm_id', 'bridge': 'bridge', 'highway': 'highway', 'layer': 'layer', 'name': 'name', 'oneway': 'oneway', 'smoothness': 'smoothness', 'surface': 'surface', 'tunnel': 'tunnel', 'width': 'width', 'z_index': 'z_index', 'addr_full': 'addr_full', 'name_2': 'name_2', 'type': 'type', 'type_id': 'type_id', 'name_id': 'name_id', 'operator': 'operator', 'SDT': 'SDT', 'SDN': 'SDN', 'Alamat': 'Alamat', 'KAB_NAME': 'KAB_NAME', 'KAB_NAME_2': 'KAB_NAME_2', });
lyr_PERUMAHANYANGMEMENUHISYARAT_4.set('fieldAliases', {'osm_id': 'osm_id', 'osm_way_id': 'osm_way_id', 'access_roo': 'access_roo', 'addr_house': 'addr_house', 'addr_stree': 'addr_stree', 'building': 'building', 'building_m': 'building_m', 'name': 'name', 'roof_mater': 'roof_mater', 'osm_id_2': 'osm_id_2', 'bridge': 'bridge', 'highway': 'highway', 'layer': 'layer', 'name_3': 'name_3', 'oneway': 'oneway', 'smoothness': 'smoothness', 'surface': 'surface', 'tunnel': 'tunnel', 'width': 'width', 'z_index': 'z_index', 'addr_full': 'addr_full', 'name_2': 'name_2', 'type': 'type', 'type_id': 'type_id', 'name_id': 'name_id', 'operator': 'operator', 'SDT': 'SDT', 'SDN': 'SDN', 'Alamat': 'Alamat', 'KAB_NAME': 'KAB_NAME', 'KAB_NAME_2': 'KAB_NAME_2', });
lyr_TITIKSEKOLAHSDSMPSMASMK_5.set('fieldAliases', {'addr_full': 'addr_full', 'name': 'name', 'type': 'type', 'type_id': 'type_id', 'name_id': 'name_id', 'operator': 'operator', 'SDT': 'SDT', 'SDN': 'SDN', 'Alamat': 'Alamat', 'KAB_NAME': 'KAB_NAME', 'layer': 'layer', 'path': 'path', 'addr_full_': 'addr_full_', 'name_2': 'name_2', 'type_2': 'type_2', 'type_id_2': 'type_id_2', 'name_id_2': 'name_id_2', 'operator_2': 'operator_2', 'SDT_2': 'SDT_2', 'SDN_2': 'SDN_2', 'Alamat_2': 'Alamat_2', 'KAB_NAME_3': 'KAB_NAME_3', 'KAB_NAME_2': 'KAB_NAME_2', });
lyr_JAKARTAPUSAT_1.set('fieldImages', {'KAB_NAME': 'TextEdit', });
lyr_AREASEKOLAH_2.set('fieldImages', {'addr_full': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', 'type_id': 'TextEdit', 'name_id': 'TextEdit', 'operator': 'TextEdit', 'SDT': 'TextEdit', 'SDN': 'TextEdit', 'Alamat': 'TextEdit', 'KAB_NAME': 'TextEdit', 'KAB_NAME_2': 'TextEdit', });
lyr_TARGETPERUMAHAN_3.set('fieldImages', {'osm_id': 'TextEdit', 'bridge': 'TextEdit', 'highway': 'TextEdit', 'layer': 'TextEdit', 'name': 'TextEdit', 'oneway': 'TextEdit', 'smoothness': 'TextEdit', 'surface': 'TextEdit', 'tunnel': 'TextEdit', 'width': 'TextEdit', 'z_index': 'TextEdit', 'addr_full': 'TextEdit', 'name_2': 'TextEdit', 'type': 'TextEdit', 'type_id': 'TextEdit', 'name_id': 'TextEdit', 'operator': 'TextEdit', 'SDT': 'TextEdit', 'SDN': 'TextEdit', 'Alamat': 'TextEdit', 'KAB_NAME': 'TextEdit', 'KAB_NAME_2': 'TextEdit', });
lyr_PERUMAHANYANGMEMENUHISYARAT_4.set('fieldImages', {'osm_id': 'TextEdit', 'osm_way_id': 'TextEdit', 'access_roo': 'TextEdit', 'addr_house': 'TextEdit', 'addr_stree': 'TextEdit', 'building': 'TextEdit', 'building_m': 'TextEdit', 'name': 'TextEdit', 'roof_mater': 'TextEdit', 'osm_id_2': 'TextEdit', 'bridge': 'TextEdit', 'highway': 'TextEdit', 'layer': 'TextEdit', 'name_3': 'TextEdit', 'oneway': 'TextEdit', 'smoothness': 'TextEdit', 'surface': 'TextEdit', 'tunnel': 'TextEdit', 'width': 'TextEdit', 'z_index': 'TextEdit', 'addr_full': 'TextEdit', 'name_2': 'TextEdit', 'type': 'TextEdit', 'type_id': 'TextEdit', 'name_id': 'TextEdit', 'operator': 'TextEdit', 'SDT': 'TextEdit', 'SDN': 'TextEdit', 'Alamat': 'TextEdit', 'KAB_NAME': 'TextEdit', 'KAB_NAME_2': 'TextEdit', });
lyr_TITIKSEKOLAHSDSMPSMASMK_5.set('fieldImages', {'addr_full': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', 'type_id': 'TextEdit', 'name_id': 'TextEdit', 'operator': 'TextEdit', 'SDT': 'TextEdit', 'SDN': 'TextEdit', 'Alamat': 'TextEdit', 'KAB_NAME': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'addr_full_': 'TextEdit', 'name_2': 'TextEdit', 'type_2': 'TextEdit', 'type_id_2': 'TextEdit', 'name_id_2': 'TextEdit', 'operator_2': 'TextEdit', 'SDT_2': 'TextEdit', 'SDN_2': 'TextEdit', 'Alamat_2': 'TextEdit', 'KAB_NAME_3': 'TextEdit', 'KAB_NAME_2': 'TextEdit', });
lyr_JAKARTAPUSAT_1.set('fieldLabels', {'KAB_NAME': 'no label', });
lyr_AREASEKOLAH_2.set('fieldLabels', {'addr_full': 'no label', 'name': 'no label', 'type': 'no label', 'type_id': 'no label', 'name_id': 'no label', 'operator': 'no label', 'SDT': 'no label', 'SDN': 'no label', 'Alamat': 'no label', 'KAB_NAME': 'no label', 'KAB_NAME_2': 'no label', });
lyr_TARGETPERUMAHAN_3.set('fieldLabels', {'osm_id': 'no label', 'bridge': 'no label', 'highway': 'no label', 'layer': 'no label', 'name': 'no label', 'oneway': 'no label', 'smoothness': 'no label', 'surface': 'no label', 'tunnel': 'no label', 'width': 'no label', 'z_index': 'no label', 'addr_full': 'no label', 'name_2': 'no label', 'type': 'no label', 'type_id': 'no label', 'name_id': 'no label', 'operator': 'no label', 'SDT': 'no label', 'SDN': 'no label', 'Alamat': 'no label', 'KAB_NAME': 'no label', 'KAB_NAME_2': 'no label', });
lyr_PERUMAHANYANGMEMENUHISYARAT_4.set('fieldLabels', {'osm_id': 'no label', 'osm_way_id': 'no label', 'access_roo': 'no label', 'addr_house': 'no label', 'addr_stree': 'no label', 'building': 'no label', 'building_m': 'no label', 'name': 'no label', 'roof_mater': 'no label', 'osm_id_2': 'no label', 'bridge': 'no label', 'highway': 'no label', 'layer': 'no label', 'name_3': 'no label', 'oneway': 'no label', 'smoothness': 'no label', 'surface': 'no label', 'tunnel': 'no label', 'width': 'no label', 'z_index': 'no label', 'addr_full': 'no label', 'name_2': 'no label', 'type': 'no label', 'type_id': 'no label', 'name_id': 'no label', 'operator': 'no label', 'SDT': 'no label', 'SDN': 'no label', 'Alamat': 'no label', 'KAB_NAME': 'no label', 'KAB_NAME_2': 'no label', });
lyr_TITIKSEKOLAHSDSMPSMASMK_5.set('fieldLabels', {'addr_full': 'no label', 'name': 'no label', 'type': 'no label', 'type_id': 'no label', 'name_id': 'no label', 'operator': 'no label', 'SDT': 'no label', 'SDN': 'no label', 'Alamat': 'no label', 'KAB_NAME': 'no label', 'layer': 'no label', 'path': 'no label', 'addr_full_': 'no label', 'name_2': 'no label', 'type_2': 'no label', 'type_id_2': 'no label', 'name_id_2': 'no label', 'operator_2': 'no label', 'SDT_2': 'no label', 'SDN_2': 'no label', 'Alamat_2': 'no label', 'KAB_NAME_3': 'no label', 'KAB_NAME_2': 'no label', });
lyr_TITIKSEKOLAHSDSMPSMASMK_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});