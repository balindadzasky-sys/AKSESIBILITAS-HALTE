var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_kecamatan_genteng_ar_1 = new ol.format.GeoJSON();
var features_kecamatan_genteng_ar_1 = format_kecamatan_genteng_ar_1.readFeatures(json_kecamatan_genteng_ar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kecamatan_genteng_ar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kecamatan_genteng_ar_1.addFeatures(features_kecamatan_genteng_ar_1);
var lyr_kecamatan_genteng_ar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kecamatan_genteng_ar_1, 
                style: style_kecamatan_genteng_ar_1,
                popuplayertitle: 'kecamatan_genteng_ar',
                interactive: true,
                title: '<img src="styles/legend/kecamatan_genteng_ar_1.png" /> kecamatan_genteng_ar'
            });
var format_GENTENG_2 = new ol.format.GeoJSON();
var features_GENTENG_2 = format_GENTENG_2.readFeatures(json_GENTENG_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GENTENG_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GENTENG_2.addFeatures(features_GENTENG_2);
var lyr_GENTENG_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GENTENG_2, 
                style: style_GENTENG_2,
                popuplayertitle: 'GENTENG',
                interactive: true,
                title: '<img src="styles/legend/GENTENG_2.png" /> GENTENG'
            });
var format_PENELEH_3 = new ol.format.GeoJSON();
var features_PENELEH_3 = format_PENELEH_3.readFeatures(json_PENELEH_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PENELEH_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PENELEH_3.addFeatures(features_PENELEH_3);
var lyr_PENELEH_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PENELEH_3, 
                style: style_PENELEH_3,
                popuplayertitle: 'PENELEH',
                interactive: true,
                title: '<img src="styles/legend/PENELEH_3.png" /> PENELEH'
            });
var format_KETABANG_4 = new ol.format.GeoJSON();
var features_KETABANG_4 = format_KETABANG_4.readFeatures(json_KETABANG_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KETABANG_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KETABANG_4.addFeatures(features_KETABANG_4);
var lyr_KETABANG_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KETABANG_4, 
                style: style_KETABANG_4,
                popuplayertitle: 'KETABANG',
                interactive: true,
                title: '<img src="styles/legend/KETABANG_4.png" /> KETABANG'
            });
var format_EMBONGKALIASIN_5 = new ol.format.GeoJSON();
var features_EMBONGKALIASIN_5 = format_EMBONGKALIASIN_5.readFeatures(json_EMBONGKALIASIN_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EMBONGKALIASIN_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EMBONGKALIASIN_5.addFeatures(features_EMBONGKALIASIN_5);
var lyr_EMBONGKALIASIN_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EMBONGKALIASIN_5, 
                style: style_EMBONGKALIASIN_5,
                popuplayertitle: 'EMBONG KALIASIN',
                interactive: true,
                title: '<img src="styles/legend/EMBONGKALIASIN_5.png" /> EMBONG KALIASIN'
            });
var format_KAPASARI_6 = new ol.format.GeoJSON();
var features_KAPASARI_6 = format_KAPASARI_6.readFeatures(json_KAPASARI_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KAPASARI_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KAPASARI_6.addFeatures(features_KAPASARI_6);
var lyr_KAPASARI_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KAPASARI_6, 
                style: style_KAPASARI_6,
                popuplayertitle: 'KAPASARI',
                interactive: true,
                title: '<img src="styles/legend/KAPASARI_6.png" /> KAPASARI'
            });
var format_jalan_clean_7 = new ol.format.GeoJSON();
var features_jalan_clean_7 = format_jalan_clean_7.readFeatures(json_jalan_clean_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_clean_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_clean_7.addFeatures(features_jalan_clean_7);
var lyr_jalan_clean_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_clean_7, 
                style: style_jalan_clean_7,
                popuplayertitle: 'jalan_clean',
                interactive: true,
                title: '<img src="styles/legend/jalan_clean_7.png" /> jalan_clean'
            });
var format_halte_pt_8 = new ol.format.GeoJSON();
var features_halte_pt_8 = format_halte_pt_8.readFeatures(json_halte_pt_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_halte_pt_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_halte_pt_8.addFeatures(features_halte_pt_8);
var lyr_halte_pt_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_halte_pt_8, 
                style: style_halte_pt_8,
                popuplayertitle: 'halte_pt',
                interactive: true,
    title: 'halte_pt<br />\
    <img src="styles/legend/halte_pt_8_0.png" /> Halte Balai Kota<br />\
    <img src="styles/legend/halte_pt_8_1.png" /> Halte Bambu Runcing<br />\
    <img src="styles/legend/halte_pt_8_2.png" /> Halte Basra<br />\
    <img src="styles/legend/halte_pt_8_3.png" /> Halte Cak Durasim A<br />\
    <img src="styles/legend/halte_pt_8_4.png" /> Halte Cak Durasim B<br />\
    <img src="styles/legend/halte_pt_8_5.png" /> Halte Embong Kemiri<br />\
    <img src="styles/legend/halte_pt_8_6.png" /> Halte Embong Malang<br />\
    <img src="styles/legend/halte_pt_8_7.png" /> Halte Embong Malang 2<br />\
    <img src="styles/legend/halte_pt_8_8.png" /> Halte Embong Wungu<br />\
    <img src="styles/legend/halte_pt_8_9.png" /> Halte Genteng Kali A<br />\
    <img src="styles/legend/halte_pt_8_10.png" /> Halte Genteng Kali B<br />\
    <img src="styles/legend/halte_pt_8_11.png" /> Halte Gondosuli<br />\
    <img src="styles/legend/halte_pt_8_12.png" /> Halte Grand City<br />\
    <img src="styles/legend/halte_pt_8_13.png" /> Halte Gubernur Suryo<br />\
    <img src="styles/legend/halte_pt_8_14.png" /> Halte Jaksa Agung Suprapto<br />\
    <img src="styles/legend/halte_pt_8_15.png" /> Halte Jimerto<br />\
    <img src="styles/legend/halte_pt_8_16.png" /> Halte Kaliasin<br />\
    <img src="styles/legend/halte_pt_8_17.png" /> Halte Kantor Dinas Pendidikan<br />\
    <img src="styles/legend/halte_pt_8_18.png" /> Halte Kayoon 1A<br />\
    <img src="styles/legend/halte_pt_8_19.png" /> Halte Kayoon 1B<br />\
    <img src="styles/legend/halte_pt_8_20.png" /> Halte Kayoon 2A<br />\
    <img src="styles/legend/halte_pt_8_21.png" /> Halte Kayoon 2B<br />\
    <img src="styles/legend/halte_pt_8_22.png" /> Halte Ketabang Ngemplak<br />\
    <img src="styles/legend/halte_pt_8_23.png" /> Halte MMPA SIOLA A<br />\
    <img src="styles/legend/halte_pt_8_24.png" /> Halte Monkasel<br />\
    <img src="styles/legend/halte_pt_8_25.png" /> Halte Monumen Sudirman<br />\
    <img src="styles/legend/halte_pt_8_26.png" /> Halte MPP SIOLA B<br />\
    <img src="styles/legend/halte_pt_8_27.png" /> Halte Ngemplak<br />\
    <img src="styles/legend/halte_pt_8_28.png" /> Halte Pangsud<br />\
    <img src="styles/legend/halte_pt_8_29.png" /> Halte Pemuda<br />\
    <img src="styles/legend/halte_pt_8_30.png" /> Halte PMI<br />\
    <img src="styles/legend/halte_pt_8_31.png" /> Halte Simpang Dukuh<br />\
    <img src="styles/legend/halte_pt_8_32.png" /> Halte Sindoro<br />\
    <img src="styles/legend/halte_pt_8_33.png" /> Halte SIOLA<br />\
    <img src="styles/legend/halte_pt_8_34.png" /> Halte Slamet<br />\
    <img src="styles/legend/halte_pt_8_35.png" /> Halte SMPN 3<br />\
    <img src="styles/legend/halte_pt_8_36.png" /> Halte Sono Kembang<br />\
    <img src="styles/legend/halte_pt_8_37.png" /> Halte Sono Kembang 2<br />\
    <img src="styles/legend/halte_pt_8_38.png" /> Halte Taman Apsari<br />\
    <img src="styles/legend/halte_pt_8_39.png" /> Halte Taman Prestasi<br />\
    <img src="styles/legend/halte_pt_8_40.png" /> Halte Tunjungan<br />\
    <img src="styles/legend/halte_pt_8_41.png" /> Halte Urip Sumoharjo 1<br />\
    <img src="styles/legend/halte_pt_8_42.png" /> Halte Wuni<br />\
    <img src="styles/legend/halte_pt_8_43.png" /> Halte Yos Sudarso<br />' });
var group_keterjangkauan400m5menitberjalan = new ol.layer.Group({
                                layers: [lyr_GENTENG_2,lyr_PENELEH_3,lyr_KETABANG_4,lyr_EMBONGKALIASIN_5,lyr_KAPASARI_6,],
                                fold: 'open',
                                title: 'keterjangkauan 400 m (5 menit berjalan)'});

lyr_Positron_0.setVisible(true);lyr_kecamatan_genteng_ar_1.setVisible(true);lyr_GENTENG_2.setVisible(true);lyr_PENELEH_3.setVisible(true);lyr_KETABANG_4.setVisible(true);lyr_EMBONGKALIASIN_5.setVisible(true);lyr_KAPASARI_6.setVisible(true);lyr_jalan_clean_7.setVisible(true);lyr_halte_pt_8.setVisible(true);
var layersList = [lyr_Positron_0,lyr_kecamatan_genteng_ar_1,group_keterjangkauan400m5menitberjalan,lyr_jalan_clean_7,lyr_halte_pt_8];
lyr_kecamatan_genteng_ar_1.set('fieldAliases', {'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Luas': 'Luas', 'Luas T': 'Luas T', 'PRES D': 'PRES D', 'PRES TD': 'PRES TD', 'SUM LUAS': 'SUM LUAS', 'luas t': 'luas t', 'sum pres t': 'sum pres t', 'sddae': 'sddae', });
lyr_GENTENG_2.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'type': 'type', 'start': 'start', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Luas': 'Luas', });
lyr_PENELEH_3.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'type': 'type', 'start': 'start', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Luas': 'Luas', 'Luas T': 'Luas T', 'LUAS TD': 'LUAS TD', });
lyr_KETABANG_4.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'type': 'type', 'start': 'start', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Luas': 'Luas', });
lyr_EMBONGKALIASIN_5.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'type': 'type', 'start': 'start', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Luas': 'Luas', });
lyr_KAPASARI_6.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Luas': 'Luas', 'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'type': 'type', 'start': 'start', });
lyr_jalan_clean_7.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', });
lyr_halte_pt_8.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'Informasi Halte__RUTE': 'Informasi Halte__RUTE', 'Informasi Halte__Destinasi': 'Informasi Halte__Destinasi', });
lyr_kecamatan_genteng_ar_1.set('fieldImages', {'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Luas': 'TextEdit', 'Luas T': 'TextEdit', 'PRES D': 'TextEdit', 'PRES TD': 'TextEdit', 'SUM LUAS': '', 'luas t': '', 'sum pres t': '', 'sddae': '', });
lyr_GENTENG_2.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Luas': 'TextEdit', });
lyr_PENELEH_3.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Luas': 'TextEdit', 'Luas T': 'TextEdit', 'LUAS TD': 'TextEdit', });
lyr_KETABANG_4.set('fieldImages', {'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'type': '', 'start': '', 'full_id': '', 'Kecamatan': '', 'Kelurahan': '', 'Luas': '', });
lyr_EMBONGKALIASIN_5.set('fieldImages', {'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'type': '', 'start': '', 'full_id': '', 'Kecamatan': '', 'Kelurahan': '', 'Luas': '', });
lyr_KAPASARI_6.set('fieldImages', {'full_id': '', 'Kecamatan': '', 'Kelurahan': '', 'Luas': '', 'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'type': '', 'start': '', });
lyr_jalan_clean_7.set('fieldImages', {'fid': '', 'osm_id': '', 'bridge': '', 'tunnel': '', 'width': '', 'highway': '', 'surface': '', 'railway': '', 'layer': '', 'oneway': '', 'name': '', 'smoothness': '', });
lyr_halte_pt_8.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'Informasi Halte__RUTE': 'TextEdit', 'Informasi Halte__Destinasi': 'TextEdit', });
lyr_kecamatan_genteng_ar_1.set('fieldLabels', {'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Luas': 'no label', 'Luas T': 'no label', 'PRES D': 'no label', 'PRES TD': 'no label', 'SUM LUAS': 'no label', 'luas t': 'no label', 'sum pres t': 'no label', 'sddae': 'no label', });
lyr_GENTENG_2.set('fieldLabels', {'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'type': 'no label', 'start': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Luas': 'no label', });
lyr_PENELEH_3.set('fieldLabels', {'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'type': 'no label', 'start': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Luas': 'no label', 'Luas T': 'no label', 'LUAS TD': 'no label', });
lyr_KETABANG_4.set('fieldLabels', {'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'type': 'no label', 'start': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Luas': 'no label', });
lyr_EMBONGKALIASIN_5.set('fieldLabels', {'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'type': 'no label', 'start': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Luas': 'no label', });
lyr_KAPASARI_6.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Luas': 'no label', 'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_jalan_clean_7.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'width': 'no label', 'highway': 'no label', 'surface': 'no label', 'railway': 'no label', 'layer': 'no label', 'oneway': 'no label', 'name': 'no label', 'smoothness': 'no label', });
lyr_halte_pt_8.set('fieldLabels', {'Nama_Halte': 'inline label - always visible', 'Keterangan': 'no label', 'Sumber': 'no label', 'Informasi Halte__RUTE': 'no label', 'Informasi Halte__Destinasi': 'no label', });
lyr_halte_pt_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});