var e=`<!DOCTYPE qgis PUBLIC 'http://mrcc.com/qgis.dtd' 'SYSTEM'>\r
<qgis projectname="{{OS}} PLANTA" version="3.44.15-Solothurn">\r
  <homePath path=""/>\r
  <title>{{OS}} PLANTA</title>\r
  <transaction mode="Disabled"/>\r
  <projectFlags set=""/>\r
  <projectCrs>\r
    <spatialrefsys nativeFormat="Wkt">\r
      <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
      <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
      <srsid>2677</srsid>\r
      <srid>31984</srid>\r
      <authid>EPSG:31984</authid>\r
      <description>SIRGAS 2000 / UTM zone 24S</description>\r
      <projectionacronym>utm</projectionacronym>\r
      <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
      <geographicflag>false</geographicflag>\r
    </spatialrefsys>\r
  </projectCrs>\r
  <verticalCrs>\r
    <spatialrefsys nativeFormat="Wkt">\r
      <wkt/>\r
      <proj4/>\r
      <srsid>0</srsid>\r
      <srid>0</srid>\r
      <authid/>\r
      <description/>\r
      <projectionacronym/>\r
      <ellipsoidacronym/>\r
      <geographicflag>false</geographicflag>\r
    </spatialrefsys>\r
  </verticalCrs>\r
  <elevation-shading-renderer combined-method="0" edl-distance="0.5" edl-distance-unit="0" edl-is-active="1" edl-strength="1000" hillshading-is-active="0" hillshading-is-multidirectional="0" hillshading-z-factor="1" is-active="0" light-altitude="45" light-azimuth="315"/>\r
  <layer-tree-group>\r
    <customproperties>\r
      <Option/>\r
    </customproperties>\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_etiquetas_planta" legend_exp="" legend_split_behavior="0" name="ETIQUETAS" patch_size="-1,-1" providerKey="ogr" source="./ETIQUETAS.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer>\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_folhas_planta" legend_exp="" legend_split_behavior="0" name="FOLHAS" patch_size="-1,-1" providerKey="ogr" source="./FOLHAS.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer>\r
    <!--INI:UC-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_uc_planta" legend_exp="" legend_split_behavior="0" name="UC" patch_size="-1,-1" providerKey="ogr" source="./UC.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:UC-->\r
    <!--INI:PODA-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_poda_planta" legend_exp="" legend_split_behavior="0" name="PODA" patch_size="-1,-1" providerKey="ogr" source="./PODA.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:PODA-->\r
    <!--INI:SUPRESSAO-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_supressao_planta" legend_exp="" legend_split_behavior="0" name="SUPRESSÃO" patch_size="-1,-1" providerKey="ogr" source="./SUPRESSAO.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:SUPRESSAO-->\r
    <!--INI:POSTES-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_postes_planta" legend_exp="" legend_split_behavior="0" name="POSTE NOVO" patch_size="-1,-1" providerKey="ogr" source="./POSTES.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:POSTES-->\r
    <!--INI:CONJ-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_conj_planta" legend_exp="" legend_split_behavior="0" name="TRECHO A CONSTRUIR CONJUGADA" patch_size="-1,-1" providerKey="ogr" source="./CONJ.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:CONJ-->\r
    <!--INI:BT-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_bt_planta" legend_exp="" legend_split_behavior="0" name="TRECHO A CONSTRUIR BT" patch_size="-1,-1" providerKey="ogr" source="./BT.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:BT-->\r
    <!--INI:MT-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_mt_planta" legend_exp="" legend_split_behavior="0" name="TRECHO A CONSTRUIR MT" patch_size="-1,-1" providerKey="ogr" source="./MT.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:MT-->\r
    <!--INI:LIMPEZA-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_limpeza_planta" legend_exp="" legend_split_behavior="0" name="LIMPEZA DE FAIXA" patch_size="-1,-1" providerKey="ogr" source="./LIMPEZA.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:LIMPEZA-->\r
    <!--INI:FAIXA-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_faixa_planta" legend_exp="" legend_split_behavior="0" name="REDE EM ÁREA - POLÍGONO" patch_size="-1,-1" providerKey="ogr" source="./FAIXA.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:FAIXA-->\r
    <!--INI:AGUA-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_agua_planta" legend_exp="" legend_split_behavior="0" name="RIOS / LAGOAS / AÇUDES" patch_size="-1,-1" providerKey="ogr" source="./AGUA.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:AGUA-->\r
    <!--INI:APP-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_app_planta" legend_exp="" legend_split_behavior="0" name="ÁREA DE PRESERVAÇÃO PERMANENTE (APP)" patch_size="-1,-1" providerKey="ogr" source="./APP.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:APP-->\r
    <!--INI:AREA-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_area_0_planta" legend_exp="" legend_split_behavior="0" name="{{AREA_NOME}}" patch_size="-1,-1" providerKey="ogr" source="./{{AREA_ARQUIVO}}">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:AREA-->\r
    <!--INI:MUNICIPIO-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_municipio_planta" legend_exp="" legend_split_behavior="0" name="MUNICÍPIO DE {{MUNICIPIO}}" patch_size="-1,-1" providerKey="ogr" source="./MUNICIPIO.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer><!--FIM:MUNICIPIO-->\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_municipios_planta" legend_exp="" legend_split_behavior="0" name="LIMITE INTERMUNICIPAL" patch_size="-1,-1" providerKey="ogr" source="./MUNICIPIOS.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer>\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_estados_planta" legend_exp="" legend_split_behavior="0" name="LIMITE INTERESTADUAL" patch_size="-1,-1" providerKey="ogr" source="./ESTADOS.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer>\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_quadro_planta" legend_exp="" legend_split_behavior="0" name="QUADRO" patch_size="-1,-1" providerKey="ogr" source="./QUADRO.geojson">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer>\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_foto_zoom_planta" legend_exp="" legend_split_behavior="0" name="FOTO DE SATÉLITE, ZOOM MAIOR (Esri World Imagery)" patch_size="-1,-1" providerKey="wms" source="type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D%3FblankTile%3Dfalse&amp;zmax=19&amp;zmin=0">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer>\r
    <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_foto_planta" legend_exp="" legend_split_behavior="0" name="FOTO DE SATÉLITE (Esri World Imagery)" patch_size="-1,-1" providerKey="wms" source="type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D&amp;zmax=17&amp;zmin=0">\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
    </layer-tree-layer>\r
    <custom-order enabled="0">\r
      <item>kit_etiquetas_planta</item>\r
      <item>kit_folhas_planta</item>\r
      <!--INI:UC-->\r
      <item>kit_uc_planta</item><!--FIM:UC-->\r
      <!--INI:PODA-->\r
      <item>kit_poda_planta</item><!--FIM:PODA-->\r
      <!--INI:SUPRESSAO-->\r
      <item>kit_supressao_planta</item><!--FIM:SUPRESSAO-->\r
      <!--INI:POSTES-->\r
      <item>kit_postes_planta</item><!--FIM:POSTES-->\r
      <!--INI:CONJ-->\r
      <item>kit_conj_planta</item><!--FIM:CONJ-->\r
      <!--INI:BT-->\r
      <item>kit_bt_planta</item><!--FIM:BT-->\r
      <!--INI:MT-->\r
      <item>kit_mt_planta</item><!--FIM:MT-->\r
      <!--INI:LIMPEZA-->\r
      <item>kit_limpeza_planta</item><!--FIM:LIMPEZA-->\r
      <!--INI:FAIXA-->\r
      <item>kit_faixa_planta</item><!--FIM:FAIXA-->\r
      <!--INI:AGUA-->\r
      <item>kit_agua_planta</item><!--FIM:AGUA-->\r
      <!--INI:APP-->\r
      <item>kit_app_planta</item><!--FIM:APP-->\r
      <!--INI:AREA-->\r
      <item>kit_area_0_planta</item><!--FIM:AREA-->\r
      <!--INI:MUNICIPIO-->\r
      <item>kit_municipio_planta</item><!--FIM:MUNICIPIO-->\r
      <item>kit_municipios_planta</item>\r
      <item>kit_estados_planta</item>\r
      <item>kit_quadro_planta</item>\r
      <item>kit_foto_zoom_planta</item>\r
      <item>kit_foto_planta</item>\r
    </custom-order>\r
  </layer-tree-group>\r
  <snapping-settings enabled="0" intersection-snapping="0" maxScale="0" minScale="0" mode="2" scaleDependencyMode="0" self-snapping="0" tolerance="12" type="1" unit="1">\r
    <individual-layer-settings>\r
      <!--INI:AGUA-->\r
      <layer-setting enabled="1" id="kit_agua_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:AGUA-->\r
      <!--INI:APP-->\r
      <layer-setting enabled="1" id="kit_app_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:APP-->\r
      <!--INI:AREA-->\r
      <layer-setting enabled="1" id="kit_area_0_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:AREA-->\r
      <!--INI:BT-->\r
      <layer-setting enabled="1" id="kit_bt_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:BT-->\r
      <!--INI:CONJ-->\r
      <layer-setting enabled="1" id="kit_conj_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:CONJ-->\r
      <layer-setting enabled="1" id="kit_estados_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/>\r
      <layer-setting enabled="1" id="kit_etiquetas_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/>\r
      <!--INI:FAIXA-->\r
      <layer-setting enabled="1" id="kit_faixa_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:FAIXA-->\r
      <layer-setting enabled="1" id="kit_folhas_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/>\r
      <!--INI:LIMPEZA-->\r
      <layer-setting enabled="1" id="kit_limpeza_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:LIMPEZA-->\r
      <!--INI:MT-->\r
      <layer-setting enabled="1" id="kit_mt_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:MT-->\r
      <!--INI:MUNICIPIO-->\r
      <layer-setting enabled="1" id="kit_municipio_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:MUNICIPIO-->\r
      <layer-setting enabled="1" id="kit_municipios_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/>\r
      <!--INI:PODA-->\r
      <layer-setting enabled="1" id="kit_poda_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:PODA-->\r
      <!--INI:POSTES-->\r
      <layer-setting enabled="1" id="kit_postes_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:POSTES-->\r
      <!--INI:SUPRESSAO-->\r
      <layer-setting enabled="1" id="kit_supressao_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:SUPRESSAO-->\r
      <!--INI:UC-->\r
      <layer-setting enabled="1" id="kit_uc_planta" maxScale="0" minScale="0" tolerance="12" type="1" units="1"/><!--FIM:UC-->\r
      </individual-layer-settings>\r
  </snapping-settings>\r
  <relations/>\r
  <polymorphicRelations/>\r
  <main-annotation-layer autoRefreshMode="Disabled" autoRefreshTime="0" hasScaleBasedVisibilityFlag="0" legendPlaceholderImage="" maxScale="0" minScale="1e+08" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" styleCategories="AllStyleCategories" type="annotation">\r
    <id>Annotations_planta</id>\r
    <datasource/>\r
    <layername>Annotations</layername>\r
    <srs>\r
      <spatialrefsys nativeFormat="Wkt">\r
        <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
        <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
        <srsid>2677</srsid>\r
        <srid>31984</srid>\r
        <authid>EPSG:31984</authid>\r
        <description>SIRGAS 2000 / UTM zone 24S</description>\r
        <projectionacronym>utm</projectionacronym>\r
        <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
        <geographicflag>false</geographicflag>\r
      </spatialrefsys>\r
    </srs>\r
    <resourceMetadata>\r
      <identifier/>\r
      <parentidentifier/>\r
      <language/>\r
      <type/>\r
      <title/>\r
      <abstract/>\r
      <links/>\r
      <dates/>\r
      <fees/>\r
      <encoding/>\r
      <crs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt/>\r
          <proj4/>\r
          <srsid>0</srsid>\r
          <srid>0</srid>\r
          <authid/>\r
          <description/>\r
          <projectionacronym/>\r
          <ellipsoidacronym/>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </crs>\r
      <extent/>\r
    </resourceMetadata>\r
    <items/>\r
    <flags>\r
      <Identifiable>1</Identifiable>\r
      <Removable>1</Removable>\r
      <Searchable>1</Searchable>\r
      <Private>0</Private>\r
    </flags>\r
    <customproperties>\r
      <Option/>\r
    </customproperties>\r
    <layerOpacity>1</layerOpacity>\r
    <blendMode>0</blendMode>\r
    <paintEffect/>\r
  </main-annotation-layer>\r
  <projectlayers>\r
    <!--INI:AGUA-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Polygon" hasScaleBasedVisibilityFlag="0" labelsEnabled="1" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Polygon">\r
      <extent>\r
        <xmin>512036</xmin>\r
        <ymin>9600448</ymin>\r
        <xmax>512320</xmax>\r
        <ymax>9600992</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89162197003060584</xmin>\r
        <ymin>-3.61481766512500924</ymin>\r
        <xmax>-38.8890641007699287</xmax>\r
        <ymax>-3.60989582191635705</ymax>\r
      </wgs84extent>\r
      <id>kit_agua_planta</id>\r
      <datasource>./AGUA.geojson</datasource>\r
      <layername>RIOS / LAGOAS / AÇUDES</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000001}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000002}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000003}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="RuleRenderer">\r
        <rules key="{00000000-0000-0000-0000-000000000004}">\r
          <rule filter="geometry_type($geometry) = 'Polygon'" key="{00000000-0000-0000-0000-000000000005}" label="POLIGONO" symbol="0"/>\r
          <rule filter="geometry_type($geometry) = 'Line'" key="{00000000-0000-0000-0000-000000000006}" label="LINHA" symbol="1"/>\r
        </rules>\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000007}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="31,63,255,204,rgb:0.1215686,0.2470588,1,0.8"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="35,35,35,255,rgb:0.1372549,0.1372549,0.1372549,1"/>\r
                <Option name="outline_style" type="QString" value="no"/>\r
                <Option name="outline_width" type="QString" value="0.26"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="1" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000008}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="31,63,255,255,rgb:0.1215686,0.2470588,1,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.8"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <labeling type="simple">\r
        <settings calloutType="simple">\r
          <text-style allowHtml="0" blendMode="0" capitalization="0" fieldName="upper(&quot;nome&quot;)" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="75" fontWordSpacing="0" forcedBold="0" forcedItalic="0" isExpression="1" legendString="Aa" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="255,255,255,255,rgb:1,1,1,1" textOpacity="1" textOrientation="horizontal" useSubstitutions="0">\r
            <families/>\r
            <text-buffer bufferBlendMode="0" bufferColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" bufferDraw="1" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="0.25" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
            <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
            <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
              <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
                <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                  <Option type="Map">\r
                    <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                    <Option name="joinstyle" type="QString" value="bevel"/>\r
                    <Option name="offset" type="QString" value="0,0"/>\r
                    <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="offset_unit" type="QString" value="MM"/>\r
                    <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                    <Option name="outline_style" type="QString" value="no"/>\r
                    <Option name="outline_width" type="QString" value="0"/>\r
                    <Option name="outline_width_unit" type="QString" value="MM"/>\r
                    <Option name="style" type="QString" value="solid"/>\r
                  </Option>\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                </layer>\r
              </symbol>\r
            </background>\r
            <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
            <dd_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dd_properties>\r
            <substitutions/>\r
          </text-style>\r
          <text-format addDirectionSymbol="0" autoWrapLength="0" decimals="3" formatNumbers="0" leftDirectionSymbol="&lt;" multilineAlign="3" placeDirectionSymbol="0" plussign="0" reverseDirectionSymbol="0" rightDirectionSymbol="&gt;" useMaxLineLengthForAutoWrap="1" wrapChar=""/>\r
          <placement allowDegraded="0" centroidInside="1" centroidWhole="0" dist="0" distMapUnitScale="3x:0,0,0,0,0,0" distUnits="MM" fitInPolygonOnly="0" geometryGenerator="" geometryGeneratorEnabled="0" geometryGeneratorType="PointGeometry" labelOffsetMapUnitScale="3x:0,0,0,0,0,0" layerType="UnknownGeometry" lineAnchorClipping="0" lineAnchorPercent="0.5" lineAnchorTextPoint="FollowPlacement" lineAnchorType="0" maxCurvedCharAngleIn="25" maxCurvedCharAngleOut="-25" maximumDistance="0" maximumDistanceMapUnitScale="3x:0,0,0,0,0,0" maximumDistanceUnit="MM" offsetType="0" offsetUnits="MM" overlapHandling="AllowOverlapIfRequired" overrunDistance="0" overrunDistanceMapUnitScale="3x:0,0,0,0,0,0" overrunDistanceUnit="MM" placement="1" placementFlags="10" polygonPlacementFlags="2" predefinedPositionOrder="TR,TL,BR,BL,R,L,TSR,BSR" preserveRotation="1" prioritization="PreferCloser" priority="5" quadOffset="4" repeatDistance="0" repeatDistanceMapUnitScale="3x:0,0,0,0,0,0" repeatDistanceUnits="MM" rotationAngle="0" rotationUnit="AngleDegrees" xOffset="0" yOffset="0"/>\r
          <rendering drawLabels="1" fontLimitPixelSize="0" fontMaxPixelSize="10000" fontMinPixelSize="0" labelPerPart="0" limitNumLabels="0" maxNumLabels="2000" mergeLines="0" minFeatureSize="0" obstacle="1" obstacleFactor="1" obstacleType="1" scaleMax="0" scaleMin="0" scaleVisibility="0" unplacedVisibility="0" upsidedownLabels="0" zIndex="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties" type="Map">\r
                <Option name="Show" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="@map_id = 'mapa'"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
              </Option>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
          <callout type="simple">\r
            <Option type="Map">\r
              <Option name="anchorPoint" type="QString" value="pole_of_inaccessibility"/>\r
              <Option name="blendMode" type="int" value="0"/>\r
              <Option name="ddProperties" type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
              <Option name="drawToAllParts" type="bool" value="false"/>\r
              <Option name="enabled" type="QString" value="0"/>\r
              <Option name="labelAnchorPoint" type="QString" value="point_on_exterior"/>\r
              <Option name="lineSymbol" type="QString" value="&lt;symbol alpha=&quot;1&quot; clip_to_extent=&quot;1&quot; force_rhr=&quot;0&quot; frame_rate=&quot;10&quot; is_animated=&quot;0&quot; name=&quot;symbol&quot; type=&quot;line&quot;&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;layer class=&quot;SimpleLine&quot; enabled=&quot;1&quot; id=&quot;{00000000-0000-0000-0000-000000000009}&quot; locked=&quot;0&quot; pass=&quot;0&quot;&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;align_dash_pattern&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;capstyle&quot; type=&quot;QString&quot; value=&quot;square&quot;/&gt;&lt;Option name=&quot;customdash&quot; type=&quot;QString&quot; value=&quot;5;2&quot;/&gt;&lt;Option name=&quot;customdash_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;customdash_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;draw_inside_polygon&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;joinstyle&quot; type=&quot;QString&quot; value=&quot;bevel&quot;/&gt;&lt;Option name=&quot;line_color&quot; type=&quot;QString&quot; value=&quot;60,60,60,255,rgb:0.2352941,0.2352941,0.2352941,1&quot;/&gt;&lt;Option name=&quot;line_style&quot; type=&quot;QString&quot; value=&quot;solid&quot;/&gt;&lt;Option name=&quot;line_width&quot; type=&quot;QString&quot; value=&quot;0.3&quot;/&gt;&lt;Option name=&quot;line_width_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;ring_filter&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;trim_distance_start&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;tweak_dash_pattern_on_corners&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;use_custom_dash&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;width_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;/Option&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;/layer&gt;&lt;/symbol&gt;"/>\r
              <Option name="minLength" type="double" value="0"/>\r
              <Option name="minLengthMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="minLengthUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromAnchor" type="double" value="0"/>\r
              <Option name="offsetFromAnchorMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromAnchorUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromLabel" type="double" value="0"/>\r
              <Option name="offsetFromLabelMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromLabelUnit" type="QString" value="MM"/>\r
            </Option>\r
          </callout>\r
        </settings>\r
      </labeling>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:AGUA-->\r
    <!--INI:APP-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Polygon" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Polygon">\r
      <extent>\r
        <xmin>512030</xmin>\r
        <ymin>9600435</ymin>\r
        <xmax>512320</xmax>\r
        <ymax>9600930</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89167593043801219</xmin>\r
        <ymin>-3.6149352817685978</ymin>\r
        <xmax>-38.88906408647977031</xmax>\r
        <ymax>-3.61045673197413253</ymax>\r
      </wgs84extent>\r
      <id>kit_app_planta</id>\r
      <datasource>./APP.geojson</datasource>\r
      <layername>ÁREA DE PRESERVAÇÃO PERMANENTE (APP)</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000010}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000011}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000012}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000013}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="244,166,180,140,rgb:0.9568627,0.6509804,0.7058824,0.5490196"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="240,138,160,255,rgb:0.9411765,0.5411765,0.627451,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.5"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:APP-->\r
    <!--INI:AREA-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Polygon" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Polygon">\r
      <extent>\r
        <xmin>511950</xmin>\r
        <ymin>9599980</ymin>\r
        <xmax>512260</xmax>\r
        <ymax>9600300</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89239561771281473</xmin>\r
        <ymin>-3.61905172366682137</ymin>\r
        <xmax>-38.88960386009551939</xmax>\r
        <ymax>-3.61615636765005499</ymax>\r
      </wgs84extent>\r
      <id>kit_area_0_planta</id>\r
      <datasource>./{{AREA_ARQUIVO}}</datasource>\r
      <layername>{{AREA_NOME}}</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000014}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000015}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000016}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="RuleRenderer">\r
        <rules key="{00000000-0000-0000-0000-000000000017}">\r
          <rule filter="geometry_type($geometry) = 'Polygon'" key="{00000000-0000-0000-0000-000000000018}" label="POLIGONO" symbol="0"/>\r
          <rule filter="geometry_type($geometry) = 'Line'" key="{00000000-0000-0000-0000-000000000019}" label="LINHA" symbol="1"/>\r
        </rules>\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000020}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="155,227,155,89,rgb:0.6078431,0.8901961,0.6078431,0.3490196"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="92,199,92,255,rgb:0.3607843,0.7803922,0.3607843,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.6"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="1" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000021}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="92,199,92,255,rgb:0.3607843,0.7803922,0.3607843,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.8"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:AREA-->\r
    <!--INI:BT-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Line" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="LineString">\r
      <extent>\r
        <xmin>512020</xmin>\r
        <ymin>9600080</ymin>\r
        <xmax>512270</xmax>\r
        <ymax>9600770</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89176580385581872</xmin>\r
        <ymin>-3.6181469548168832</ymin>\r
        <xmax>-38.8895139240087957</xmax>\r
        <ymax>-3.6119042968321331</ymax>\r
      </wgs84extent>\r
      <id>kit_bt_planta</id>\r
      <datasource>./BT.geojson</datasource>\r
      <layername>TRECHO A CONSTRUIR BT</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000022}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000023}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000024}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000025}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="34,224,34,255,rgb:0.1333333,0.8784314,0.1333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="1.3"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:BT-->\r
    <!--INI:CONJ-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Line" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="LineString">\r
      <extent>\r
        <xmin>512230</xmin>\r
        <ymin>9600770</ymin>\r
        <xmax>512360</xmax>\r
        <ymax>9600800</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.88987489204259163</xmin>\r
        <ymin>-3.61190434072171618</ymin>\r
        <xmax>-38.88870427469151281</xmax>\r
        <ymax>-3.61163278947696487</ymax>\r
      </wgs84extent>\r
      <id>kit_conj_planta</id>\r
      <datasource>./CONJ.geojson</datasource>\r
      <layername>TRECHO A CONSTRUIR CONJUGADA</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000026}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000027}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000028}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000029}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="138,43,226,255,rgb:0.5411765,0.1686275,0.8862745,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="1.3"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:CONJ-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Polygon" hasScaleBasedVisibilityFlag="0" labelsEnabled="1" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Polygon">\r
      <extent>\r
        <xmin>-48.75520000000000209</xmin>\r
        <ymin>-10.91900000000000048</ymin>\r
        <xmax>-34.80270000000000152</xmax>\r
        <ymax>-1.05279999999999996</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-48.75520000000000209</xmin>\r
        <ymin>-10.91900000000000048</ymin>\r
        <xmax>-34.80270000000000152</xmax>\r
        <ymax>-1.05279999999999996</ymax>\r
      </wgs84extent>\r
      <id>kit_estados_planta</id>\r
      <datasource>./ESTADOS.geojson</datasource>\r
      <layername>LIMITE INTERESTADUAL</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>GEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],CS[ellipsoidal,2],AXIS["geodetic latitude (Lat)",north,ORDER[1],ANGLEUNIT["degree",0.0174532925199433]],AXIS["geodetic longitude (Lon)",east,ORDER[2],ANGLEUNIT["degree",0.0174532925199433]],USAGE[SCOPE["Horizontal component of 3D system."],AREA["Latin America - Central America and South America - onshore and offshore. Brazil - onshore and offshore."],BBOX[-59.87,-122.19,32.72,-25.28]],ID["EPSG",4674],REMARK["Replaces SIRGAS 1995 system (CRS code 4179) for South America; expands SIRGAS to Central America."]]</wkt>\r
          <proj4>+proj=longlat +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +no_defs</proj4>\r
          <srsid>3517</srsid>\r
          <srid>4674</srid>\r
          <authid>EPSG:4674</authid>\r
          <description>SIRGAS 2000</description>\r
          <projectionacronym>longlat</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>true</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>GEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],CS[ellipsoidal,2],AXIS["geodetic latitude (Lat)",north,ORDER[1],ANGLEUNIT["degree",0.0174532925199433]],AXIS["geodetic longitude (Lon)",east,ORDER[2],ANGLEUNIT["degree",0.0174532925199433]],USAGE[SCOPE["Horizontal component of 3D system."],AREA["Latin America - Central America and South America - onshore and offshore. Brazil - onshore and offshore."],BBOX[-59.87,-122.19,32.72,-25.28]],ID["EPSG",4674],REMARK["Replaces SIRGAS 1995 system (CRS code 4179) for South America; expands SIRGAS to Central America."]]</wkt>\r
            <proj4>+proj=longlat +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +no_defs</proj4>\r
            <srsid>3517</srsid>\r
            <srid>4674</srid>\r
            <authid>EPSG:4674</authid>\r
            <description>SIRGAS 2000</description>\r
            <projectionacronym>longlat</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>true</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000030}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000031}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000032}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000033}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="0,0,0,0,rgb:0,0,0,0"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.7"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="no"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <labeling type="simple">\r
        <settings calloutType="simple">\r
          <text-style allowHtml="0" blendMode="0" capitalization="0" fieldName="&quot;sigla&quot;" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="4" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="75" fontWordSpacing="0" forcedBold="0" forcedItalic="0" isExpression="1" legendString="Aa" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="255,255,255,255,rgb:1,1,1,1" textOpacity="1" textOrientation="horizontal" useSubstitutions="0">\r
            <families/>\r
            <text-buffer bufferBlendMode="0" bufferColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" bufferDraw="1" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="0.20000000000000001" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
            <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
            <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
              <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
                <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                  <Option type="Map">\r
                    <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                    <Option name="joinstyle" type="QString" value="bevel"/>\r
                    <Option name="offset" type="QString" value="0,0"/>\r
                    <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="offset_unit" type="QString" value="MM"/>\r
                    <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                    <Option name="outline_style" type="QString" value="no"/>\r
                    <Option name="outline_width" type="QString" value="0"/>\r
                    <Option name="outline_width_unit" type="QString" value="MM"/>\r
                    <Option name="style" type="QString" value="solid"/>\r
                  </Option>\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                </layer>\r
              </symbol>\r
            </background>\r
            <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
            <dd_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dd_properties>\r
            <substitutions/>\r
          </text-style>\r
          <text-format addDirectionSymbol="0" autoWrapLength="0" decimals="3" formatNumbers="0" leftDirectionSymbol="&lt;" multilineAlign="3" placeDirectionSymbol="0" plussign="0" reverseDirectionSymbol="0" rightDirectionSymbol="&gt;" useMaxLineLengthForAutoWrap="1" wrapChar=""/>\r
          <placement allowDegraded="0" centroidInside="1" centroidWhole="0" dist="0" distMapUnitScale="3x:0,0,0,0,0,0" distUnits="MM" fitInPolygonOnly="0" geometryGenerator="" geometryGeneratorEnabled="0" geometryGeneratorType="PointGeometry" labelOffsetMapUnitScale="3x:0,0,0,0,0,0" layerType="UnknownGeometry" lineAnchorClipping="0" lineAnchorPercent="0.5" lineAnchorTextPoint="FollowPlacement" lineAnchorType="0" maxCurvedCharAngleIn="25" maxCurvedCharAngleOut="-25" maximumDistance="0" maximumDistanceMapUnitScale="3x:0,0,0,0,0,0" maximumDistanceUnit="MM" offsetType="0" offsetUnits="MM" overlapHandling="AllowOverlapIfRequired" overrunDistance="0" overrunDistanceMapUnitScale="3x:0,0,0,0,0,0" overrunDistanceUnit="MM" placement="1" placementFlags="10" polygonPlacementFlags="2" predefinedPositionOrder="TR,TL,BR,BL,R,L,TSR,BSR" preserveRotation="1" prioritization="PreferCloser" priority="5" quadOffset="4" repeatDistance="0" repeatDistanceMapUnitScale="3x:0,0,0,0,0,0" repeatDistanceUnits="MM" rotationAngle="0" rotationUnit="AngleDegrees" xOffset="0" yOffset="0"/>\r
          <rendering drawLabels="1" fontLimitPixelSize="0" fontMaxPixelSize="10000" fontMinPixelSize="0" labelPerPart="0" limitNumLabels="0" maxNumLabels="2000" mergeLines="0" minFeatureSize="0" obstacle="1" obstacleFactor="1" obstacleType="1" scaleMax="0" scaleMin="0" scaleVisibility="0" unplacedVisibility="0" upsidedownLabels="0" zIndex="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties" type="Map">\r
                <Option name="Show" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="@map_id = 'mini2'"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
              </Option>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
          <callout type="simple">\r
            <Option type="Map">\r
              <Option name="anchorPoint" type="QString" value="pole_of_inaccessibility"/>\r
              <Option name="blendMode" type="int" value="0"/>\r
              <Option name="ddProperties" type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
              <Option name="drawToAllParts" type="bool" value="false"/>\r
              <Option name="enabled" type="QString" value="0"/>\r
              <Option name="labelAnchorPoint" type="QString" value="point_on_exterior"/>\r
              <Option name="lineSymbol" type="QString" value="&lt;symbol alpha=&quot;1&quot; clip_to_extent=&quot;1&quot; force_rhr=&quot;0&quot; frame_rate=&quot;10&quot; is_animated=&quot;0&quot; name=&quot;symbol&quot; type=&quot;line&quot;&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;layer class=&quot;SimpleLine&quot; enabled=&quot;1&quot; id=&quot;{00000000-0000-0000-0000-000000000034}&quot; locked=&quot;0&quot; pass=&quot;0&quot;&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;align_dash_pattern&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;capstyle&quot; type=&quot;QString&quot; value=&quot;square&quot;/&gt;&lt;Option name=&quot;customdash&quot; type=&quot;QString&quot; value=&quot;5;2&quot;/&gt;&lt;Option name=&quot;customdash_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;customdash_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;draw_inside_polygon&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;joinstyle&quot; type=&quot;QString&quot; value=&quot;bevel&quot;/&gt;&lt;Option name=&quot;line_color&quot; type=&quot;QString&quot; value=&quot;60,60,60,255,rgb:0.2352941,0.2352941,0.2352941,1&quot;/&gt;&lt;Option name=&quot;line_style&quot; type=&quot;QString&quot; value=&quot;solid&quot;/&gt;&lt;Option name=&quot;line_width&quot; type=&quot;QString&quot; value=&quot;0.3&quot;/&gt;&lt;Option name=&quot;line_width_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;ring_filter&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;trim_distance_start&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;tweak_dash_pattern_on_corners&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;use_custom_dash&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;width_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;/Option&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;/layer&gt;&lt;/symbol&gt;"/>\r
              <Option name="minLength" type="double" value="0"/>\r
              <Option name="minLengthMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="minLengthUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromAnchor" type="double" value="0"/>\r
              <Option name="offsetFromAnchorMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromAnchorUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromLabel" type="double" value="0"/>\r
              <Option name="offsetFromLabelMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromLabelUnit" type="QString" value="MM"/>\r
            </Option>\r
          </callout>\r
        </settings>\r
      </labeling>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="sigla">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="sigla" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="sigla"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="sigla" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="sigla"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer>\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Point" hasScaleBasedVisibilityFlag="0" labelsEnabled="1" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Point">\r
      <extent>\r
        <xmin>511800</xmin>\r
        <ymin>9600068</ymin>\r
        <xmax>512360</xmax>\r
        <ymax>9601100</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89374714048940263</xmin>\r
        <ymin>-3.61825575315110681</ymin>\r
        <xmax>-38.88870350047389479</xmax>\r
        <ymax>-3.60891870859150599</ymax>\r
      </wgs84extent>\r
      <id>kit_etiquetas_planta</id>\r
      <datasource>./ETIQUETAS.geojson</datasource>\r
      <layername>ETIQUETAS</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="0" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000035}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000036}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000037}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="nullSymbol">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <labeling type="simple">\r
        <settings calloutType="simple">\r
          <text-style allowHtml="0" blendMode="0" capitalization="0" fieldName="texto" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="75" fontWordSpacing="0" forcedBold="0" forcedItalic="0" isExpression="0" legendString="Aa" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal" useSubstitutions="0">\r
            <families/>\r
            <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
            <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
            <background shapeBlendMode="0" shapeBorderColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" shapeBorderWidth="0.25" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="1" shapeFillColor="255,255,255,220,rgb:1,1,1,0.8627451" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="1.3999999999999999" shapeSizeY="0.90000000000000002" shapeType="0">\r
              <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
                <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                  <Option type="Map">\r
                    <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="color" type="QString" value="255,255,255,220,rgb:1,1,1,0.8627451"/>\r
                    <Option name="joinstyle" type="QString" value="bevel"/>\r
                    <Option name="offset" type="QString" value="0,0"/>\r
                    <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="offset_unit" type="QString" value="MM"/>\r
                    <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                    <Option name="outline_style" type="QString" value="solid"/>\r
                    <Option name="outline_width" type="QString" value="0.25"/>\r
                    <Option name="outline_width_unit" type="QString" value="MM"/>\r
                    <Option name="style" type="QString" value="solid"/>\r
                  </Option>\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                </layer>\r
              </symbol>\r
            </background>\r
            <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
            <dd_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dd_properties>\r
            <substitutions/>\r
          </text-style>\r
          <text-format addDirectionSymbol="0" autoWrapLength="0" decimals="3" formatNumbers="0" leftDirectionSymbol="&lt;" multilineAlign="1" placeDirectionSymbol="0" plussign="0" reverseDirectionSymbol="0" rightDirectionSymbol="&gt;" useMaxLineLengthForAutoWrap="1" wrapChar=""/>\r
          <placement allowDegraded="1" centroidInside="0" centroidWhole="0" dist="7" distMapUnitScale="3x:0,0,0,0,0,0" distUnits="MM" fitInPolygonOnly="0" geometryGenerator="" geometryGeneratorEnabled="0" geometryGeneratorType="PointGeometry" labelOffsetMapUnitScale="3x:0,0,0,0,0,0" layerType="UnknownGeometry" lineAnchorClipping="0" lineAnchorPercent="0.5" lineAnchorTextPoint="FollowPlacement" lineAnchorType="0" maxCurvedCharAngleIn="25" maxCurvedCharAngleOut="-25" maximumDistance="0" maximumDistanceMapUnitScale="3x:0,0,0,0,0,0" maximumDistanceUnit="MM" offsetType="0" offsetUnits="MM" overlapHandling="AllowOverlapIfRequired" overrunDistance="0" overrunDistanceMapUnitScale="3x:0,0,0,0,0,0" overrunDistanceUnit="MM" placement="0" placementFlags="10" polygonPlacementFlags="2" predefinedPositionOrder="TR,TL,BR,BL,R,L,TSR,BSR" preserveRotation="1" prioritization="PreferCloser" priority="10" quadOffset="4" repeatDistance="0" repeatDistanceMapUnitScale="3x:0,0,0,0,0,0" repeatDistanceUnits="MM" rotationAngle="0" rotationUnit="AngleDegrees" xOffset="0" yOffset="0"/>\r
          <rendering drawLabels="1" fontLimitPixelSize="0" fontMaxPixelSize="10000" fontMinPixelSize="0" labelPerPart="0" limitNumLabels="0" maxNumLabels="2000" mergeLines="0" minFeatureSize="0" obstacle="1" obstacleFactor="1" obstacleType="1" scaleMax="0" scaleMin="0" scaleVisibility="0" unplacedVisibility="0" upsidedownLabels="0" zIndex="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties" type="Map">\r
                <Option name="Show" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="coalesce(&quot;folha&quot; = attribute(@atlas_feature,'folha'), &quot;folha&quot; = coalesce(to_int(@kit_folha_etiquetas), 1))"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
              </Option>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
          <callout type="simple">\r
            <Option type="Map">\r
              <Option name="anchorPoint" type="QString" value="pole_of_inaccessibility"/>\r
              <Option name="blendMode" type="int" value="0"/>\r
              <Option name="ddProperties" type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
              <Option name="drawToAllParts" type="bool" value="false"/>\r
              <Option name="enabled" type="QString" value="1"/>\r
              <Option name="labelAnchorPoint" type="QString" value="point_on_exterior"/>\r
              <Option name="lineSymbol" type="QString" value="&lt;symbol alpha=&quot;1&quot; clip_to_extent=&quot;1&quot; force_rhr=&quot;0&quot; frame_rate=&quot;10&quot; is_animated=&quot;0&quot; name=&quot;symbol&quot; type=&quot;line&quot;&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;layer class=&quot;SimpleLine&quot; enabled=&quot;1&quot; id=&quot;{00000000-0000-0000-0000-000000000038}&quot; locked=&quot;0&quot; pass=&quot;0&quot;&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;align_dash_pattern&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;capstyle&quot; type=&quot;QString&quot; value=&quot;round&quot;/&gt;&lt;Option name=&quot;customdash&quot; type=&quot;QString&quot; value=&quot;5;2&quot;/&gt;&lt;Option name=&quot;customdash_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;customdash_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;draw_inside_polygon&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;joinstyle&quot; type=&quot;QString&quot; value=&quot;round&quot;/&gt;&lt;Option name=&quot;line_color&quot; type=&quot;QString&quot; value=&quot;255,255,255,255,rgb:1,1,1,1&quot;/&gt;&lt;Option name=&quot;line_style&quot; type=&quot;QString&quot; value=&quot;solid&quot;/&gt;&lt;Option name=&quot;line_width&quot; type=&quot;QString&quot; value=&quot;0.7&quot;/&gt;&lt;Option name=&quot;line_width_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;ring_filter&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;trim_distance_start&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;tweak_dash_pattern_on_corners&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;use_custom_dash&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;width_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;/Option&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;/layer&gt;&lt;layer class=&quot;MarkerLine&quot; enabled=&quot;1&quot; id=&quot;{00000000-0000-0000-0000-000000000039}&quot; locked=&quot;0&quot; pass=&quot;0&quot;&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;average_angle_length&quot; type=&quot;QString&quot; value=&quot;4&quot;/&gt;&lt;Option name=&quot;average_angle_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;average_angle_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;interval&quot; type=&quot;QString&quot; value=&quot;3&quot;/&gt;&lt;Option name=&quot;interval_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;interval_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;offset_along_line&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;offset_along_line_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;offset_along_line_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;place_on_every_part&quot; type=&quot;bool&quot; value=&quot;true&quot;/&gt;&lt;Option name=&quot;placements&quot; type=&quot;QString&quot; value=&quot;LastVertex&quot;/&gt;&lt;Option name=&quot;ring_filter&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;rotate&quot; type=&quot;QString&quot; value=&quot;1&quot;/&gt;&lt;/Option&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;symbol alpha=&quot;1&quot; clip_to_extent=&quot;1&quot; force_rhr=&quot;0&quot; frame_rate=&quot;10&quot; is_animated=&quot;0&quot; name=&quot;@symbol@1&quot; type=&quot;marker&quot;&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;layer class=&quot;SimpleMarker&quot; enabled=&quot;1&quot; id=&quot;{00000000-0000-0000-0000-000000000040}&quot; locked=&quot;0&quot; pass=&quot;0&quot;&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;angle&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;cap_style&quot; type=&quot;QString&quot; value=&quot;square&quot;/&gt;&lt;Option name=&quot;color&quot; type=&quot;QString&quot; value=&quot;255,255,255,255,rgb:1,1,1,1&quot;/&gt;&lt;Option name=&quot;horizontal_anchor_point&quot; type=&quot;QString&quot; value=&quot;1&quot;/&gt;&lt;Option name=&quot;joinstyle&quot; type=&quot;QString&quot; value=&quot;bevel&quot;/&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;filled_arrowhead&quot;/&gt;&lt;Option name=&quot;offset&quot; type=&quot;QString&quot; value=&quot;0,0&quot;/&gt;&lt;Option name=&quot;offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;outline_color&quot; type=&quot;QString&quot; value=&quot;17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1&quot;/&gt;&lt;Option name=&quot;outline_style&quot; type=&quot;QString&quot; value=&quot;solid&quot;/&gt;&lt;Option name=&quot;outline_width&quot; type=&quot;QString&quot; value=&quot;0.2&quot;/&gt;&lt;Option name=&quot;outline_width_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;outline_width_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;scale_method&quot; type=&quot;QString&quot; value=&quot;diameter&quot;/&gt;&lt;Option name=&quot;size&quot; type=&quot;QString&quot; value=&quot;2.2&quot;/&gt;&lt;Option name=&quot;size_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;size_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;vertical_anchor_point&quot; type=&quot;QString&quot; value=&quot;1&quot;/&gt;&lt;/Option&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;/layer&gt;&lt;/symbol&gt;&lt;/layer&gt;&lt;/symbol&gt;"/>\r
              <Option name="minLength" type="double" value="0"/>\r
              <Option name="minLengthMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="minLengthUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromAnchor" type="double" value="0"/>\r
              <Option name="offsetFromAnchorMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromAnchorUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromLabel" type="double" value="0"/>\r
              <Option name="offsetFromLabelMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromLabelUnit" type="QString" value="MM"/>\r
            </Option>\r
          </callout>\r
        </settings>\r
      </labeling>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="id">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="folha">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="tipo">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="texto">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="id" index="0" name=""/>\r
        <alias field="folha" index="1" name=""/>\r
        <alias field="tipo" index="2" name=""/>\r
        <alias field="texto" index="3" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="id"/>\r
        <default applyOnUpdate="0" expression="" field="folha"/>\r
        <default applyOnUpdate="0" expression="" field="tipo"/>\r
        <default applyOnUpdate="0" expression="" field="texto"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="id" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="folha" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="tipo" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="texto" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="id"/>\r
        <constraint desc="" exp="" field="folha"/>\r
        <constraint desc="" exp="" field="tipo"/>\r
        <constraint desc="" exp="" field="texto"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer>\r
    <!--INI:FAIXA-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Polygon" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Polygon">\r
      <extent>\r
        <xmin>512018.55771407851716504</xmin>\r
        <ymin>9600079.58791830763220787</ymin>\r
        <xmax>512188.28623938857344911</xmax>\r
        <ymax>9600918.34260642901062965</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89177894982989159</xmin>\r
        <ymin>-3.61815068444885402</ymin>\r
        <xmax>-38.89024971993900692</xmax>\r
        <ymax>-3.61056234018834665</ymax>\r
      </wgs84extent>\r
      <id>kit_faixa_planta</id>\r
      <datasource>./FAIXA.geojson</datasource>\r
      <layername>REDE EM ÁREA - POLÍGONO</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000041}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000042}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000043}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000044}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="232,211,164,102,rgb:0.9098039,0.827451,0.6431373,0.4"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="232,211,164,255,rgb:0.9098039,0.827451,0.6431373,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.7"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:FAIXA-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Polygon" hasScaleBasedVisibilityFlag="0" labelsEnabled="1" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Polygon">\r
      <extent>\r
        <xmin>511130</xmin>\r
        <ymin>9599380</ymin>\r
        <xmax>513030</xmax>\r
        <ymax>9601700</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89978072983009838</xmin>\r
        <ymin>-3.62448073528127601</ymin>\r
        <xmax>-38.88266964479253573</xmax>\r
        <ymax>-3.60348978625736205</ymax>\r
      </wgs84extent>\r
      <id>kit_folhas_planta</id>\r
      <datasource>./FOLHAS.geojson</datasource>\r
      <layername>FOLHAS</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000045}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000046}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000047}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="RuleRenderer">\r
        <rules key="{00000000-0000-0000-0000-000000000048}">\r
          <!--INI:TRECHOS-->\r
        <rule filter="&quot;detalhe&quot; AND NOT coalesce(attribute(@atlas_feature,'detalhe'), false)" key="{00000000-0000-0000-0000-000000000049}" label="TRECHO" symbol="0"/><!--FIM:TRECHOS-->\r
        </rules>\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000050}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="square"/>\r
                <Option name="customdash" type="QString" value="2;1.2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="line_color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="1"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <labeling type="rule-based">\r
        <rules key="{00000000-0000-0000-0000-000000000051}">\r
          <!--INI:TRECHOS-->\r
        <rule description="TRECHO" filter="&quot;detalhe&quot; AND NOT coalesce(attribute(@atlas_feature,'detalhe'), false)" key="{00000000-0000-0000-0000-000000000052}">\r
            <settings calloutType="simple">\r
              <text-style allowHtml="0" blendMode="0" capitalization="0" fieldName="'TRECHO ' || &quot;folha&quot;" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="75" fontWordSpacing="0" forcedBold="0" forcedItalic="0" isExpression="1" legendString="Aa" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="255,255,255,255,rgb:1,1,1,1" textOpacity="1" textOrientation="horizontal" useSubstitutions="0">\r
                <families/>\r
                <text-buffer bufferBlendMode="0" bufferColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" bufferDraw="1" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="0.14999999999999999" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
                <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
                <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
                  <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                    <data_defined_properties>\r
                      <Option type="Map">\r
                        <Option name="name" type="QString" value=""/>\r
                        <Option name="properties"/>\r
                        <Option name="type" type="QString" value="collection"/>\r
                      </Option>\r
                    </data_defined_properties>\r
                    <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                      <Option type="Map">\r
                        <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                        <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                        <Option name="joinstyle" type="QString" value="bevel"/>\r
                        <Option name="offset" type="QString" value="0,0"/>\r
                        <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                        <Option name="offset_unit" type="QString" value="MM"/>\r
                        <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                        <Option name="outline_style" type="QString" value="no"/>\r
                        <Option name="outline_width" type="QString" value="0"/>\r
                        <Option name="outline_width_unit" type="QString" value="MM"/>\r
                        <Option name="style" type="QString" value="solid"/>\r
                      </Option>\r
                      <data_defined_properties>\r
                        <Option type="Map">\r
                          <Option name="name" type="QString" value=""/>\r
                          <Option name="properties"/>\r
                          <Option name="type" type="QString" value="collection"/>\r
                        </Option>\r
                      </data_defined_properties>\r
                    </layer>\r
                  </symbol>\r
                </background>\r
                <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
                <dd_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </dd_properties>\r
                <substitutions/>\r
              </text-style>\r
              <text-format addDirectionSymbol="0" autoWrapLength="0" decimals="3" formatNumbers="0" leftDirectionSymbol="&lt;" multilineAlign="3" placeDirectionSymbol="0" plussign="0" reverseDirectionSymbol="0" rightDirectionSymbol="&gt;" useMaxLineLengthForAutoWrap="1" wrapChar=""/>\r
              <placement allowDegraded="0" centroidInside="0" centroidWhole="0" dist="0" distMapUnitScale="3x:0,0,0,0,0,0" distUnits="MM" fitInPolygonOnly="0" geometryGenerator="" geometryGeneratorEnabled="0" geometryGeneratorType="PointGeometry" labelOffsetMapUnitScale="3x:0,0,0,0,0,0" layerType="UnknownGeometry" lineAnchorClipping="0" lineAnchorPercent="0.5" lineAnchorTextPoint="FollowPlacement" lineAnchorType="0" maxCurvedCharAngleIn="25" maxCurvedCharAngleOut="-25" maximumDistance="0" maximumDistanceMapUnitScale="3x:0,0,0,0,0,0" maximumDistanceUnit="MM" offsetType="0" offsetUnits="MM" overlapHandling="AllowOverlapIfRequired" overrunDistance="0" overrunDistanceMapUnitScale="3x:0,0,0,0,0,0" overrunDistanceUnit="MM" placement="8" placementFlags="10" polygonPlacementFlags="2" predefinedPositionOrder="TR,TL,BR,BL,R,L,TSR,BSR" preserveRotation="1" prioritization="PreferCloser" priority="5" quadOffset="4" repeatDistance="0" repeatDistanceMapUnitScale="3x:0,0,0,0,0,0" repeatDistanceUnits="MM" rotationAngle="0" rotationUnit="AngleDegrees" xOffset="0" yOffset="0"/>\r
              <rendering drawLabels="1" fontLimitPixelSize="0" fontMaxPixelSize="10000" fontMinPixelSize="0" labelPerPart="0" limitNumLabels="0" maxNumLabels="2000" mergeLines="0" minFeatureSize="0" obstacle="1" obstacleFactor="1" obstacleType="1" scaleMax="0" scaleMin="0" scaleVisibility="0" unplacedVisibility="0" upsidedownLabels="0" zIndex="0"/>\r
              <dd_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </dd_properties>\r
              <callout type="simple">\r
                <Option type="Map">\r
                  <Option name="anchorPoint" type="QString" value="pole_of_inaccessibility"/>\r
                  <Option name="blendMode" type="int" value="0"/>\r
                  <Option name="ddProperties" type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                  <Option name="drawToAllParts" type="bool" value="false"/>\r
                  <Option name="enabled" type="QString" value="0"/>\r
                  <Option name="labelAnchorPoint" type="QString" value="point_on_exterior"/>\r
                  <Option name="lineSymbol" type="QString" value="&lt;symbol alpha=&quot;1&quot; clip_to_extent=&quot;1&quot; force_rhr=&quot;0&quot; frame_rate=&quot;10&quot; is_animated=&quot;0&quot; name=&quot;symbol&quot; type=&quot;line&quot;&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;layer class=&quot;SimpleLine&quot; enabled=&quot;1&quot; id=&quot;{00000000-0000-0000-0000-000000000053}&quot; locked=&quot;0&quot; pass=&quot;0&quot;&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;align_dash_pattern&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;capstyle&quot; type=&quot;QString&quot; value=&quot;square&quot;/&gt;&lt;Option name=&quot;customdash&quot; type=&quot;QString&quot; value=&quot;5;2&quot;/&gt;&lt;Option name=&quot;customdash_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;customdash_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;draw_inside_polygon&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;joinstyle&quot; type=&quot;QString&quot; value=&quot;bevel&quot;/&gt;&lt;Option name=&quot;line_color&quot; type=&quot;QString&quot; value=&quot;60,60,60,255,rgb:0.2352941,0.2352941,0.2352941,1&quot;/&gt;&lt;Option name=&quot;line_style&quot; type=&quot;QString&quot; value=&quot;solid&quot;/&gt;&lt;Option name=&quot;line_width&quot; type=&quot;QString&quot; value=&quot;0.3&quot;/&gt;&lt;Option name=&quot;line_width_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;ring_filter&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;trim_distance_start&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;tweak_dash_pattern_on_corners&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;use_custom_dash&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;width_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;/Option&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;/layer&gt;&lt;/symbol&gt;"/>\r
                  <Option name="minLength" type="double" value="0"/>\r
                  <Option name="minLengthMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="minLengthUnit" type="QString" value="MM"/>\r
                  <Option name="offsetFromAnchor" type="double" value="0"/>\r
                  <Option name="offsetFromAnchorMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offsetFromAnchorUnit" type="QString" value="MM"/>\r
                  <Option name="offsetFromLabel" type="double" value="0"/>\r
                  <Option name="offsetFromLabelMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offsetFromLabelUnit" type="QString" value="MM"/>\r
                </Option>\r
              </callout>\r
            </settings>\r
          </rule><!--FIM:TRECHOS-->\r
        </rules>\r
      </labeling>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="folha">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="titulo">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="escala">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="grade">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="arquivo">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="detalhe">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="folha" index="0" name=""/>\r
        <alias field="titulo" index="1" name=""/>\r
        <alias field="escala" index="2" name=""/>\r
        <alias field="grade" index="3" name=""/>\r
        <alias field="arquivo" index="4" name=""/>\r
        <alias field="detalhe" index="5" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="folha"/>\r
        <default applyOnUpdate="0" expression="" field="titulo"/>\r
        <default applyOnUpdate="0" expression="" field="escala"/>\r
        <default applyOnUpdate="0" expression="" field="grade"/>\r
        <default applyOnUpdate="0" expression="" field="arquivo"/>\r
        <default applyOnUpdate="0" expression="" field="detalhe"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="folha" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="titulo" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="escala" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="grade" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="arquivo" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="detalhe" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="folha"/>\r
        <constraint desc="" exp="" field="titulo"/>\r
        <constraint desc="" exp="" field="escala"/>\r
        <constraint desc="" exp="" field="grade"/>\r
        <constraint desc="" exp="" field="arquivo"/>\r
        <constraint desc="" exp="" field="detalhe"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer>\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" hasScaleBasedVisibilityFlag="0" legendPlaceholderImage="" maxScale="0" minScale="1e+08" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" styleCategories="AllStyleCategories" type="raster">\r
      <extent>\r
        <xmin>-20037508.34278924390673637</xmin>\r
        <ymin>-20037508.34278924763202667</ymin>\r
        <xmax>20037508.34278924390673637</xmax>\r
        <ymax>20037508.34278924763202667</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-180</xmin>\r
        <ymin>-85.05112877980660357</ymin>\r
        <xmax>180</xmax>\r
        <ymax>85.05112877980660357</ymax>\r
      </wgs84extent>\r
      <id>kit_foto_planta</id>\r
      <datasource>type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D&amp;zmax=17&amp;zmin=0</datasource>\r
      <layername>FOTO DE SATÉLITE (Esri World Imagery)</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["WGS 84 / Pseudo-Mercator",BASEGEOGCRS["WGS 84",ENSEMBLE["World Geodetic System 1984 ensemble",MEMBER["World Geodetic System 1984 (Transit)"],MEMBER["World Geodetic System 1984 (G730)"],MEMBER["World Geodetic System 1984 (G873)"],MEMBER["World Geodetic System 1984 (G1150)"],MEMBER["World Geodetic System 1984 (G1674)"],MEMBER["World Geodetic System 1984 (G1762)"],MEMBER["World Geodetic System 1984 (G2139)"],MEMBER["World Geodetic System 1984 (G2296)"],ELLIPSOID["WGS 84",6378137,298.257223563,LENGTHUNIT["metre",1]],ENSEMBLEACCURACY[2.0]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4326]],CONVERSION["Popular Visualisation Pseudo-Mercator",METHOD["Popular Visualisation Pseudo Mercator",ID["EPSG",1024]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["False easting",0,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",0,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["easting (X)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["northing (Y)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Web mapping and visualisation."],AREA["World between 85.06°S and 85.06°N."],BBOX[-85.06,-180,85.06,180]],ID["EPSG",3857]]</wkt>\r
          <proj4>+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs</proj4>\r
          <srsid>3857</srsid>\r
          <srid>3857</srid>\r
          <authid>EPSG:3857</authid>\r
          <description>WGS 84 / Pseudo-Mercator</description>\r
          <projectionacronym>merc</projectionacronym>\r
          <ellipsoidacronym>EPSG:7030</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt/>\r
            <proj4/>\r
            <srsid>0</srsid>\r
            <srid>0</srid>\r
            <authid/>\r
            <description/>\r
            <projectionacronym/>\r
            <ellipsoidacronym/>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider>wms</provider>\r
      <noData>\r
        <noDataList bandNo="1" useSrcNoData="0"/>\r
      </noData>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal bandNumber="1" enabled="0" fetchMode="0" mode="0">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation band="1" enabled="0" mode="RepresentsElevationSurface" symbology="Line" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000054}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000055}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
      </elevation>\r
      <customproperties>\r
        <Option type="Map">\r
          <Option name="identify/format" type="QString" value="Undefined"/>\r
        </Option>\r
      </customproperties>\r
      <mapTip enabled="1"/>\r
      <pipe-data-defined-properties>\r
        <Option type="Map">\r
          <Option name="name" type="QString" value=""/>\r
          <Option name="properties"/>\r
          <Option name="type" type="QString" value="collection"/>\r
        </Option>\r
      </pipe-data-defined-properties>\r
      <pipe>\r
        <provider>\r
          <resampling enabled="false" maxOversampling="2" zoomedInResamplingMethod="nearestNeighbour" zoomedOutResamplingMethod="nearestNeighbour"/>\r
        </provider>\r
        <rasterrenderer alphaBand="-1" band="1" nodataColor="" opacity="1" type="singlebandcolordata">\r
          <rasterTransparency/>\r
          <minMaxOrigin>\r
            <limits>None</limits>\r
            <extent>WholeRaster</extent>\r
            <statAccuracy>Estimated</statAccuracy>\r
            <cumulativeCutLower>0.02</cumulativeCutLower>\r
            <cumulativeCutUpper>0.98</cumulativeCutUpper>\r
            <stdDevFactor>2</stdDevFactor>\r
          </minMaxOrigin>\r
        </rasterrenderer>\r
        <brightnesscontrast brightness="0" contrast="0" gamma="1"/>\r
        <huesaturation colorizeBlue="128" colorizeGreen="128" colorizeOn="0" colorizeRed="255" colorizeStrength="100" grayscaleMode="0" invertColors="0" saturation="0"/>\r
        <rasterresampler maxOversampling="2"/>\r
        <resamplingStage>resamplingFilter</resamplingStage>\r
      </pipe>\r
      <blendMode>0</blendMode>\r
    </maplayer>\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" hasScaleBasedVisibilityFlag="0" legendPlaceholderImage="" maxScale="0" minScale="1e+08" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" styleCategories="AllStyleCategories" type="raster">\r
      <extent>\r
        <xmin>-20037508.34278924390673637</xmin>\r
        <ymin>-20037508.34278924763202667</ymin>\r
        <xmax>20037508.34278924390673637</xmax>\r
        <ymax>20037508.34278924763202667</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-180</xmin>\r
        <ymin>-85.05112877980660357</ymin>\r
        <xmax>180</xmax>\r
        <ymax>85.05112877980660357</ymax>\r
      </wgs84extent>\r
      <id>kit_foto_zoom_planta</id>\r
      <datasource>type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D%3FblankTile%3Dfalse&amp;zmax=19&amp;zmin=0</datasource>\r
      <layername>FOTO DE SATÉLITE, ZOOM MAIOR (Esri World Imagery)</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["WGS 84 / Pseudo-Mercator",BASEGEOGCRS["WGS 84",ENSEMBLE["World Geodetic System 1984 ensemble",MEMBER["World Geodetic System 1984 (Transit)"],MEMBER["World Geodetic System 1984 (G730)"],MEMBER["World Geodetic System 1984 (G873)"],MEMBER["World Geodetic System 1984 (G1150)"],MEMBER["World Geodetic System 1984 (G1674)"],MEMBER["World Geodetic System 1984 (G1762)"],MEMBER["World Geodetic System 1984 (G2139)"],MEMBER["World Geodetic System 1984 (G2296)"],ELLIPSOID["WGS 84",6378137,298.257223563,LENGTHUNIT["metre",1]],ENSEMBLEACCURACY[2.0]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4326]],CONVERSION["Popular Visualisation Pseudo-Mercator",METHOD["Popular Visualisation Pseudo Mercator",ID["EPSG",1024]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["False easting",0,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",0,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["easting (X)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["northing (Y)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Web mapping and visualisation."],AREA["World between 85.06°S and 85.06°N."],BBOX[-85.06,-180,85.06,180]],ID["EPSG",3857]]</wkt>\r
          <proj4>+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs</proj4>\r
          <srsid>3857</srsid>\r
          <srid>3857</srid>\r
          <authid>EPSG:3857</authid>\r
          <description>WGS 84 / Pseudo-Mercator</description>\r
          <projectionacronym>merc</projectionacronym>\r
          <ellipsoidacronym>EPSG:7030</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt/>\r
            <proj4/>\r
            <srsid>0</srsid>\r
            <srid>0</srid>\r
            <authid/>\r
            <description/>\r
            <projectionacronym/>\r
            <ellipsoidacronym/>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider>wms</provider>\r
      <noData>\r
        <noDataList bandNo="1" useSrcNoData="0"/>\r
      </noData>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal bandNumber="1" enabled="0" fetchMode="0" mode="0">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation band="1" enabled="0" mode="RepresentsElevationSurface" symbology="Line" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000056}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000057}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
      </elevation>\r
      <customproperties>\r
        <Option type="Map">\r
          <Option name="identify/format" type="QString" value="Undefined"/>\r
        </Option>\r
      </customproperties>\r
      <mapTip enabled="1"/>\r
      <pipe-data-defined-properties>\r
        <Option type="Map">\r
          <Option name="name" type="QString" value=""/>\r
          <Option name="properties"/>\r
          <Option name="type" type="QString" value="collection"/>\r
        </Option>\r
      </pipe-data-defined-properties>\r
      <pipe>\r
        <provider>\r
          <resampling enabled="false" maxOversampling="2" zoomedInResamplingMethod="nearestNeighbour" zoomedOutResamplingMethod="nearestNeighbour"/>\r
        </provider>\r
        <rasterrenderer alphaBand="-1" band="1" nodataColor="" opacity="1" type="singlebandcolordata">\r
          <rasterTransparency/>\r
          <minMaxOrigin>\r
            <limits>None</limits>\r
            <extent>WholeRaster</extent>\r
            <statAccuracy>Estimated</statAccuracy>\r
            <cumulativeCutLower>0.02</cumulativeCutLower>\r
            <cumulativeCutUpper>0.98</cumulativeCutUpper>\r
            <stdDevFactor>2</stdDevFactor>\r
          </minMaxOrigin>\r
        </rasterrenderer>\r
        <brightnesscontrast brightness="0" contrast="0" gamma="1"/>\r
        <huesaturation colorizeBlue="128" colorizeGreen="128" colorizeOn="0" colorizeRed="255" colorizeStrength="100" grayscaleMode="0" invertColors="0" saturation="0"/>\r
        <rasterresampler maxOversampling="2"/>\r
        <resamplingStage>resamplingFilter</resamplingStage>\r
      </pipe>\r
      <blendMode>0</blendMode>\r
    </maplayer>\r
    <!--INI:LIMPEZA-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Polygon" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Polygon">\r
      <extent>\r
        <xmin>512236</xmin>\r
        <ymin>9600580</ymin>\r
        <xmax>512262</xmax>\r
        <ymax>9600620</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.88982066869239418</xmin>\r
        <ymin>-3.61362325201245538</ymin>\r
        <xmax>-38.88958650766750225</xmax>\r
        <ymax>-3.61326134603595239</ymax>\r
      </wgs84extent>\r
      <id>kit_limpeza_planta</id>\r
      <datasource>./LIMPEZA.geojson</datasource>\r
      <layername>LIMPEZA DE FAIXA</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000058}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000059}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000060}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000061}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="255,255,0,190,rgb:1,1,0,0.745098"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="255,255,0,255,rgb:1,1,0,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.5"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:LIMPEZA-->\r
    <!--INI:MT-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Line" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="LineString">\r
      <extent>\r
        <xmin>511800</xmin>\r
        <ymin>9600770</ymin>\r
        <xmax>512230</xmax>\r
        <ymax>9601100</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89374714048940263</xmin>\r
        <ymin>-3.61190480348368936</ymin>\r
        <xmax>-38.88987485933454025</xmax>\r
        <ymax>-3.60891885163800108</ymax>\r
      </wgs84extent>\r
      <id>kit_mt_planta</id>\r
      <datasource>./MT.geojson</datasource>\r
      <layername>TRECHO A CONSTRUIR MT</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000062}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000063}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000064}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000065}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="255,127,39,255,rgb:1,0.4980392,0.1529412,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="1.3"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:MT-->\r
    <!--INI:MUNICIPIO-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Polygon" hasScaleBasedVisibilityFlag="0" labelsEnabled="1" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Polygon">\r
      <extent>\r
        <xmin>502800</xmin>\r
        <ymin>9591100</ymin>\r
        <xmax>521300</xmax>\r
        <ymax>9609600</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.97478954057120859</xmin>\r
        <ymin>-3.69939463161396276</ymin>\r
        <xmax>-38.8081856224767705</xmax>\r
        <ymax>-3.53200650524616</ymax>\r
      </wgs84extent>\r
      <id>kit_municipio_planta</id>\r
      <datasource>./MUNICIPIO.geojson</datasource>\r
      <layername>MUNICÍPIO DE {{MUNICIPIO}}</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000066}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000067}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000068}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000069}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="255,0,255,191,rgb:1,0,1,0.7490196"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.5"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties" type="Map">\r
                    <Option name="fillColor" type="Map">\r
                      <Option name="active" type="bool" value="true"/>\r
                      <Option name="expression" type="QString" value="if(@map_id = 'mapa', '0,0,0,0', '255,0,255,191')"/>\r
                      <Option name="type" type="int" value="3"/>\r
                    </Option>\r
                  </Option>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <labeling type="simple">\r
        <settings calloutType="simple">\r
          <text-style allowHtml="0" blendMode="0" capitalization="0" fieldName="upper(&quot;nome&quot;)" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="4" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="75" fontWordSpacing="0" forcedBold="0" forcedItalic="0" isExpression="1" legendString="Aa" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="255,255,255,255,rgb:1,1,1,1" textOpacity="1" textOrientation="horizontal" useSubstitutions="0">\r
            <families/>\r
            <text-buffer bufferBlendMode="0" bufferColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" bufferDraw="1" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="0.25" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
            <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
            <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
              <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
                <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                  <Option type="Map">\r
                    <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                    <Option name="joinstyle" type="QString" value="bevel"/>\r
                    <Option name="offset" type="QString" value="0,0"/>\r
                    <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="offset_unit" type="QString" value="MM"/>\r
                    <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                    <Option name="outline_style" type="QString" value="no"/>\r
                    <Option name="outline_width" type="QString" value="0"/>\r
                    <Option name="outline_width_unit" type="QString" value="MM"/>\r
                    <Option name="style" type="QString" value="solid"/>\r
                  </Option>\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                </layer>\r
              </symbol>\r
            </background>\r
            <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
            <dd_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dd_properties>\r
            <substitutions/>\r
          </text-style>\r
          <text-format addDirectionSymbol="0" autoWrapLength="0" decimals="3" formatNumbers="0" leftDirectionSymbol="&lt;" multilineAlign="3" placeDirectionSymbol="0" plussign="0" reverseDirectionSymbol="0" rightDirectionSymbol="&gt;" useMaxLineLengthForAutoWrap="1" wrapChar=""/>\r
          <placement allowDegraded="0" centroidInside="1" centroidWhole="0" dist="0" distMapUnitScale="3x:0,0,0,0,0,0" distUnits="MM" fitInPolygonOnly="0" geometryGenerator="" geometryGeneratorEnabled="0" geometryGeneratorType="PointGeometry" labelOffsetMapUnitScale="3x:0,0,0,0,0,0" layerType="UnknownGeometry" lineAnchorClipping="0" lineAnchorPercent="0.5" lineAnchorTextPoint="FollowPlacement" lineAnchorType="0" maxCurvedCharAngleIn="25" maxCurvedCharAngleOut="-25" maximumDistance="0" maximumDistanceMapUnitScale="3x:0,0,0,0,0,0" maximumDistanceUnit="MM" offsetType="0" offsetUnits="MM" overlapHandling="AllowOverlapIfRequired" overrunDistance="0" overrunDistanceMapUnitScale="3x:0,0,0,0,0,0" overrunDistanceUnit="MM" placement="1" placementFlags="10" polygonPlacementFlags="2" predefinedPositionOrder="TR,TL,BR,BL,R,L,TSR,BSR" preserveRotation="1" prioritization="PreferCloser" priority="5" quadOffset="4" repeatDistance="0" repeatDistanceMapUnitScale="3x:0,0,0,0,0,0" repeatDistanceUnits="MM" rotationAngle="0" rotationUnit="AngleDegrees" xOffset="0" yOffset="0"/>\r
          <rendering drawLabels="1" fontLimitPixelSize="0" fontMaxPixelSize="10000" fontMinPixelSize="0" labelPerPart="0" limitNumLabels="0" maxNumLabels="2000" mergeLines="0" minFeatureSize="0" obstacle="1" obstacleFactor="1" obstacleType="1" scaleMax="0" scaleMin="0" scaleVisibility="0" unplacedVisibility="0" upsidedownLabels="0" zIndex="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties" type="Map">\r
                <Option name="Show" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="@map_id = 'mapa'"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
              </Option>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
          <callout type="simple">\r
            <Option type="Map">\r
              <Option name="anchorPoint" type="QString" value="pole_of_inaccessibility"/>\r
              <Option name="blendMode" type="int" value="0"/>\r
              <Option name="ddProperties" type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
              <Option name="drawToAllParts" type="bool" value="false"/>\r
              <Option name="enabled" type="QString" value="0"/>\r
              <Option name="labelAnchorPoint" type="QString" value="point_on_exterior"/>\r
              <Option name="lineSymbol" type="QString" value="&lt;symbol alpha=&quot;1&quot; clip_to_extent=&quot;1&quot; force_rhr=&quot;0&quot; frame_rate=&quot;10&quot; is_animated=&quot;0&quot; name=&quot;symbol&quot; type=&quot;line&quot;&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;layer class=&quot;SimpleLine&quot; enabled=&quot;1&quot; id=&quot;{00000000-0000-0000-0000-000000000070}&quot; locked=&quot;0&quot; pass=&quot;0&quot;&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;align_dash_pattern&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;capstyle&quot; type=&quot;QString&quot; value=&quot;square&quot;/&gt;&lt;Option name=&quot;customdash&quot; type=&quot;QString&quot; value=&quot;5;2&quot;/&gt;&lt;Option name=&quot;customdash_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;customdash_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;draw_inside_polygon&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;joinstyle&quot; type=&quot;QString&quot; value=&quot;bevel&quot;/&gt;&lt;Option name=&quot;line_color&quot; type=&quot;QString&quot; value=&quot;60,60,60,255,rgb:0.2352941,0.2352941,0.2352941,1&quot;/&gt;&lt;Option name=&quot;line_style&quot; type=&quot;QString&quot; value=&quot;solid&quot;/&gt;&lt;Option name=&quot;line_width&quot; type=&quot;QString&quot; value=&quot;0.3&quot;/&gt;&lt;Option name=&quot;line_width_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;ring_filter&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;trim_distance_start&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;tweak_dash_pattern_on_corners&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;use_custom_dash&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;width_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;/Option&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;/layer&gt;&lt;/symbol&gt;"/>\r
              <Option name="minLength" type="double" value="0"/>\r
              <Option name="minLengthMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="minLengthUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromAnchor" type="double" value="0"/>\r
              <Option name="offsetFromAnchorMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromAnchorUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromLabel" type="double" value="0"/>\r
              <Option name="offsetFromLabelMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromLabelUnit" type="QString" value="MM"/>\r
            </Option>\r
          </callout>\r
        </settings>\r
      </labeling>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:MUNICIPIO-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Polygon" hasScaleBasedVisibilityFlag="0" labelsEnabled="1" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Polygon">\r
      <extent>\r
        <xmin>489800</xmin>\r
        <ymin>9580600</ymin>\r
        <xmax>531800</xmax>\r
        <ymax>9619600</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-39.09186481332616125</xmin>\r
        <ymin>-3.79438769199298376</ymin>\r
        <xmax>-38.71359901674460957</xmax>\r
        <ymax>-3.441513449693824</ymax>\r
      </wgs84extent>\r
      <id>kit_municipios_planta</id>\r
      <datasource>./MUNICIPIOS.geojson</datasource>\r
      <layername>LIMITE INTERMUNICIPAL</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000071}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000072}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000073}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000074}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="square"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.65"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000075}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="square"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="line_color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.35"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <labeling type="simple">\r
        <settings calloutType="simple">\r
          <text-style allowHtml="0" blendMode="0" capitalization="0" fieldName="upper(&quot;nome&quot;)" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="3" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="75" fontWordSpacing="0" forcedBold="0" forcedItalic="0" isExpression="1" legendString="Aa" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="255,255,255,255,rgb:1,1,1,1" textOpacity="1" textOrientation="horizontal" useSubstitutions="0">\r
            <families/>\r
            <text-buffer bufferBlendMode="0" bufferColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" bufferDraw="1" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="0.17999999999999999" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
            <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
            <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
              <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
                <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                  <Option type="Map">\r
                    <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                    <Option name="joinstyle" type="QString" value="bevel"/>\r
                    <Option name="offset" type="QString" value="0,0"/>\r
                    <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="offset_unit" type="QString" value="MM"/>\r
                    <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                    <Option name="outline_style" type="QString" value="no"/>\r
                    <Option name="outline_width" type="QString" value="0"/>\r
                    <Option name="outline_width_unit" type="QString" value="MM"/>\r
                    <Option name="style" type="QString" value="solid"/>\r
                  </Option>\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                </layer>\r
              </symbol>\r
            </background>\r
            <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
            <dd_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dd_properties>\r
            <substitutions/>\r
          </text-style>\r
          <text-format addDirectionSymbol="0" autoWrapLength="0" decimals="3" formatNumbers="0" leftDirectionSymbol="&lt;" multilineAlign="3" placeDirectionSymbol="0" plussign="0" reverseDirectionSymbol="0" rightDirectionSymbol="&gt;" useMaxLineLengthForAutoWrap="1" wrapChar=""/>\r
          <placement allowDegraded="0" centroidInside="1" centroidWhole="0" dist="0" distMapUnitScale="3x:0,0,0,0,0,0" distUnits="MM" fitInPolygonOnly="0" geometryGenerator="" geometryGeneratorEnabled="0" geometryGeneratorType="PointGeometry" labelOffsetMapUnitScale="3x:0,0,0,0,0,0" layerType="UnknownGeometry" lineAnchorClipping="0" lineAnchorPercent="0.5" lineAnchorTextPoint="FollowPlacement" lineAnchorType="0" maxCurvedCharAngleIn="25" maxCurvedCharAngleOut="-25" maximumDistance="0" maximumDistanceMapUnitScale="3x:0,0,0,0,0,0" maximumDistanceUnit="MM" offsetType="0" offsetUnits="MM" overlapHandling="PreventOverlap" overrunDistance="0" overrunDistanceMapUnitScale="3x:0,0,0,0,0,0" overrunDistanceUnit="MM" placement="4" placementFlags="10" polygonPlacementFlags="2" predefinedPositionOrder="TR,TL,BR,BL,R,L,TSR,BSR" preserveRotation="1" prioritization="PreferCloser" priority="5" quadOffset="4" repeatDistance="0" repeatDistanceMapUnitScale="3x:0,0,0,0,0,0" repeatDistanceUnits="MM" rotationAngle="0" rotationUnit="AngleDegrees" xOffset="0" yOffset="0"/>\r
          <rendering drawLabels="1" fontLimitPixelSize="0" fontMaxPixelSize="10000" fontMinPixelSize="0" labelPerPart="0" limitNumLabels="0" maxNumLabels="2000" mergeLines="0" minFeatureSize="0" obstacle="1" obstacleFactor="1" obstacleType="1" scaleMax="0" scaleMin="0" scaleVisibility="0" unplacedVisibility="0" upsidedownLabels="0" zIndex="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties" type="Map">\r
                <Option name="Show" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="@map_id = 'mini1'"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
              </Option>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
          <callout type="simple">\r
            <Option type="Map">\r
              <Option name="anchorPoint" type="QString" value="pole_of_inaccessibility"/>\r
              <Option name="blendMode" type="int" value="0"/>\r
              <Option name="ddProperties" type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
              <Option name="drawToAllParts" type="bool" value="false"/>\r
              <Option name="enabled" type="QString" value="0"/>\r
              <Option name="labelAnchorPoint" type="QString" value="point_on_exterior"/>\r
              <Option name="lineSymbol" type="QString" value="&lt;symbol alpha=&quot;1&quot; clip_to_extent=&quot;1&quot; force_rhr=&quot;0&quot; frame_rate=&quot;10&quot; is_animated=&quot;0&quot; name=&quot;symbol&quot; type=&quot;line&quot;&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;layer class=&quot;SimpleLine&quot; enabled=&quot;1&quot; id=&quot;{00000000-0000-0000-0000-000000000076}&quot; locked=&quot;0&quot; pass=&quot;0&quot;&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;align_dash_pattern&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;capstyle&quot; type=&quot;QString&quot; value=&quot;square&quot;/&gt;&lt;Option name=&quot;customdash&quot; type=&quot;QString&quot; value=&quot;5;2&quot;/&gt;&lt;Option name=&quot;customdash_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;customdash_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;dash_pattern_offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;draw_inside_polygon&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;joinstyle&quot; type=&quot;QString&quot; value=&quot;bevel&quot;/&gt;&lt;Option name=&quot;line_color&quot; type=&quot;QString&quot; value=&quot;60,60,60,255,rgb:0.2352941,0.2352941,0.2352941,1&quot;/&gt;&lt;Option name=&quot;line_style&quot; type=&quot;QString&quot; value=&quot;solid&quot;/&gt;&lt;Option name=&quot;line_width&quot; type=&quot;QString&quot; value=&quot;0.3&quot;/&gt;&lt;Option name=&quot;line_width_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;offset&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;ring_filter&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_end_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;trim_distance_start&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;Option name=&quot;trim_distance_start_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&lt;Option name=&quot;tweak_dash_pattern_on_corners&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;use_custom_dash&quot; type=&quot;QString&quot; value=&quot;0&quot;/&gt;&lt;Option name=&quot;width_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&lt;/Option&gt;&lt;data_defined_properties&gt;&lt;Option type=&quot;Map&quot;&gt;&lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&lt;Option name=&quot;properties&quot;/&gt;&lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&lt;/Option&gt;&lt;/data_defined_properties&gt;&lt;/layer&gt;&lt;/symbol&gt;"/>\r
              <Option name="minLength" type="double" value="0"/>\r
              <Option name="minLengthMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="minLengthUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromAnchor" type="double" value="0"/>\r
              <Option name="offsetFromAnchorMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromAnchorUnit" type="QString" value="MM"/>\r
              <Option name="offsetFromLabel" type="double" value="0"/>\r
              <Option name="offsetFromLabelMapUnitScale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offsetFromLabelUnit" type="QString" value="MM"/>\r
            </Option>\r
          </callout>\r
        </settings>\r
      </labeling>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer>\r
    <!--INI:PODA-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Point" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Point">\r
      <extent>\r
        <xmin>512262</xmin>\r
        <ymin>9600630</ymin>\r
        <xmax>512270</xmax>\r
        <ymax>9600640</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.88958657328370094</xmin>\r
        <ymin>-3.61317087667625225</ymin>\r
        <xmax>-38.88951452626981364</xmax>\r
        <ymax>-3.61308039852412133</ymax>\r
      </wgs84extent>\r
      <id>kit_poda_planta</id>\r
      <datasource>./PODA.geojson</datasource>\r
      <layername>PODA</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="0" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000077}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000078}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000079}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000080}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="255,140,0,255,rgb:1,0.5490196,0,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="2.2"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:PODA-->\r
    <!--INI:POSTES-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Point" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Point">\r
      <extent>\r
        <xmin>511800</xmin>\r
        <ymin>9600080</ymin>\r
        <xmax>512360</xmax>\r
        <ymax>9601100</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89374714048940263</xmin>\r
        <ymin>-3.6181471899164066</ymin>\r
        <xmax>-38.88870351371988221</xmax>\r
        <ymax>-3.60891870859150599</ymax>\r
      </wgs84extent>\r
      <id>kit_postes_planta</id>\r
      <datasource>./POSTES.geojson</datasource>\r
      <layername>POSTE NOVO</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="0" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000081}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000082}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000083}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000084}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="1"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:POSTES-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="No geometry" hasScaleBasedVisibilityFlag="0" legendPlaceholderImage="" maxScale="0" minScale="1e+08" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" styleCategories="AllStyleCategories" type="vector" wkbType="NoGeometry">\r
      <id>kit_quadro_planta</id>\r
      <datasource>./QUADRO.geojson</datasource>\r
      <layername>QUADRO</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt/>\r
          <proj4/>\r
          <srsid>0</srsid>\r
          <srid>0</srid>\r
          <authid/>\r
          <description/>\r
          <projectionacronym/>\r
          <ellipsoidacronym/>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt/>\r
            <proj4/>\r
            <srsid>0</srsid>\r
            <srid>0</srid>\r
            <authid/>\r
            <description/>\r
            <projectionacronym/>\r
            <ellipsoidacronym/>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="1" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000085}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000086}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000087}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="folha">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="ordem">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="texto">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
        <field configurationFlags="NoFlag" name="medida">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="folha" index="0" name=""/>\r
        <alias field="ordem" index="1" name=""/>\r
        <alias field="texto" index="2" name=""/>\r
        <alias field="medida" index="3" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="folha"/>\r
        <default applyOnUpdate="0" expression="" field="ordem"/>\r
        <default applyOnUpdate="0" expression="" field="texto"/>\r
        <default applyOnUpdate="0" expression="" field="medida"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="folha" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="ordem" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="texto" notnull_strength="0" unique_strength="0"/>\r
        <constraint constraints="0" exp_strength="0" field="medida" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="folha"/>\r
        <constraint desc="" exp="" field="ordem"/>\r
        <constraint desc="" exp="" field="texto"/>\r
        <constraint desc="" exp="" field="medida"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer>\r
    <!--INI:SUPRESSAO-->\r
    <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Point" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Point">\r
      <extent>\r
        <xmin>512245</xmin>\r
        <ymin>9600605</ymin>\r
        <xmax>512245</xmax>\r
        <ymax>9600605</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.8897396117141767</xmin>\r
        <ymin>-3.61339706874129707</ymin>\r
        <xmax>-38.8897396117141767</xmax>\r
        <ymax>-3.61339706874129707</ymax>\r
      </wgs84extent>\r
      <id>kit_supressao_planta</id>\r
      <datasource>./SUPRESSAO.geojson</datasource>\r
      <layername>SUPRESSÃO</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="0" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000088}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000089}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000090}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000091}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="212,0,0,255,rgb:0.8313725,0,0,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="2.2"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:SUPRESSAO-->\r
    <!--INI:UC-->\r
  <maplayer autoRefreshMode="Disabled" autoRefreshTime="0" geometry="Point" hasScaleBasedVisibilityFlag="0" labelsEnabled="0" legendPlaceholderImage="" maxScale="0" minScale="100000000" readOnly="0" refreshOnNotifyEnabled="0" refreshOnNotifyMessage="" simplifyAlgorithm="0" simplifyDrawingHints="1" simplifyDrawingTol="1" simplifyLocal="1" simplifyMaxScale="1" styleCategories="AllStyleCategories" symbologyReferenceScale="-1" type="vector" wkbType="Point">\r
      <extent>\r
        <xmin>512010</xmin>\r
        <ymin>9600068</ymin>\r
        <xmax>512010</xmax>\r
        <ymax>9600068</ymax>\r
      </extent>\r
      <wgs84extent>\r
        <xmin>-38.89185509654189588</xmin>\r
        <ymin>-3.61825552882538926</ymin>\r
        <xmax>-38.89185509654189588</xmax>\r
        <ymax>-3.61825552882538926</ymax>\r
      </wgs84extent>\r
      <id>kit_uc_planta</id>\r
      <datasource>./UC.geojson</datasource>\r
      <layername>UC</layername>\r
      <srs>\r
        <spatialrefsys nativeFormat="Wkt">\r
          <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
          <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
          <srsid>2677</srsid>\r
          <srid>31984</srid>\r
          <authid>EPSG:31984</authid>\r
          <description>SIRGAS 2000 / UTM zone 24S</description>\r
          <projectionacronym>utm</projectionacronym>\r
          <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
          <geographicflag>false</geographicflag>\r
        </spatialrefsys>\r
      </srs>\r
      <resourceMetadata>\r
        <identifier/>\r
        <parentidentifier/>\r
        <language/>\r
        <type>dataset</type>\r
        <title/>\r
        <abstract/>\r
        <links/>\r
        <dates/>\r
        <fees/>\r
        <encoding/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <extent/>\r
      </resourceMetadata>\r
      <provider encoding="UTF-8">ogr</provider>\r
      <vectorjoins/>\r
      <layerDependencies/>\r
      <dataDependencies/>\r
      <expressionfields/>\r
      <map-layer-style-manager current="default">\r
        <map-layer-style name="default"/>\r
      </map-layer-style-manager>\r
      <auxiliaryLayer/>\r
      <flags>\r
        <Identifiable>1</Identifiable>\r
        <Removable>1</Removable>\r
        <Searchable>1</Searchable>\r
        <Private>0</Private>\r
      </flags>\r
      <temporal accumulate="0" durationField="" durationUnit="min" enabled="0" endExpression="" endField="" fixedDuration="0" limitMode="0" mode="0" startExpression="" startField="">\r
        <fixedRange>\r
          <start/>\r
          <end/>\r
        </fixedRange>\r
      </temporal>\r
      <elevation binding="Centroid" clamping="Terrain" customToleranceEnabled="0" extrusion="0" extrusionEnabled="0" respectLayerSymbol="1" showMarkerSymbolInSurfacePlots="0" symbology="Line" type="IndividualFeatures" zoffset="0" zscale="1">\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
        <profileLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000092}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="round"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="round"/>\r
                <Option name="line_color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.6"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileLineSymbol>\r
        <profileFillSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000093}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="85,85,85,255,rgb:0.3333333,0.3333333,0.3333333,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileFillSymbol>\r
        <profileMarkerSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000094}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="136,136,136,255,rgb:0.5333333,0.5333333,0.5333333,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.2"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="3"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </profileMarkerSymbol>\r
      </elevation>\r
      <renderer-v2 enableorderby="0" forceraster="0" referencescale="-1" symbollevels="0" type="singleSymbol">\r
        <symbols>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="0" type="marker">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000095}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="angle" type="QString" value="0"/>\r
                <Option name="cap_style" type="QString" value="square"/>\r
                <Option name="color" type="QString" value="0,230,0,255,rgb:0,0.9019608,0,1"/>\r
                <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="name" type="QString" value="circle"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
                <Option name="outline_style" type="QString" value="solid"/>\r
                <Option name="outline_width" type="QString" value="0.3"/>\r
                <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="scale_method" type="QString" value="diameter"/>\r
                <Option name="size" type="QString" value="2.6"/>\r
                <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="size_unit" type="QString" value="MM"/>\r
                <Option name="vertical_anchor_point" type="QString" value="1"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </symbols>\r
        <rotation/>\r
        <sizescale/>\r
        <data-defined-properties>\r
          <Option type="Map">\r
            <Option name="name" type="QString" value=""/>\r
            <Option name="properties"/>\r
            <Option name="type" type="QString" value="collection"/>\r
          </Option>\r
        </data-defined-properties>\r
      </renderer-v2>\r
      <selection mode="Default">\r
        <selectionColor invalid="1"/>\r
      </selection>\r
      <customproperties>\r
        <Option/>\r
      </customproperties>\r
      <blendMode>0</blendMode>\r
      <featureBlendMode>0</featureBlendMode>\r
      <layerOpacity>1</layerOpacity>\r
      <geometryOptions geometryPrecision="0" removeDuplicateNodes="0">\r
        <activeChecks type="StringList">\r
          <Option type="QString" value=""/>\r
        </activeChecks>\r
        <checkConfiguration/>\r
      </geometryOptions>\r
      <legend showLabelLegend="0" type="default-vector"/>\r
      <referencedLayers/>\r
      <referencingLayers/>\r
      <fieldConfiguration>\r
        <field configurationFlags="NoFlag" name="nome">\r
          <editWidget type="">\r
            <config>\r
              <Option/>\r
            </config>\r
          </editWidget>\r
        </field>\r
      </fieldConfiguration>\r
      <aliases>\r
        <alias field="nome" index="0" name=""/>\r
      </aliases>\r
      <defaults>\r
        <default applyOnUpdate="0" expression="" field="nome"/>\r
      </defaults>\r
      <constraints>\r
        <constraint constraints="0" exp_strength="0" field="nome" notnull_strength="0" unique_strength="0"/>\r
      </constraints>\r
      <constraintExpressions>\r
        <constraint desc="" exp="" field="nome"/>\r
      </constraintExpressions>\r
      <expressionfields/>\r
      <attributeactions/>\r
      <attributetableconfig actionWidgetStyle="dropDown" sortExpression="" sortOrder="0">\r
        <columns/>\r
      </attributetableconfig>\r
      <conditionalstyles>\r
        <rowstyles/>\r
        <fieldstyles/>\r
      </conditionalstyles>\r
      <storedexpressions/>\r
      <editform tolerant="1"/>\r
      <editforminit/>\r
      <editforminitcodesource>0</editforminitcodesource>\r
      <editforminitfilepath/>\r
      <editforminitcode></editforminitcode>\r
      <featformsuppress>0</featformsuppress>\r
      <editorlayout>generatedlayout</editorlayout>\r
      <editable/>\r
      <labelOnTop/>\r
      <reuseLastValue/>\r
      <dataDefinedFieldProperties/>\r
      <widgets/>\r
      <previewExpression/>\r
      <mapTip enabled="1"/>\r
    </maplayer><!--FIM:UC-->\r
  </projectlayers>\r
  <layerorder>\r
    <layer id="kit_etiquetas_planta"/>\r
    <layer id="kit_folhas_planta"/>\r
    <!--INI:UC-->\r
    <layer id="kit_uc_planta"/><!--FIM:UC-->\r
    <!--INI:PODA-->\r
    <layer id="kit_poda_planta"/><!--FIM:PODA-->\r
    <!--INI:SUPRESSAO-->\r
    <layer id="kit_supressao_planta"/><!--FIM:SUPRESSAO-->\r
    <!--INI:POSTES-->\r
    <layer id="kit_postes_planta"/><!--FIM:POSTES-->\r
    <!--INI:CONJ-->\r
    <layer id="kit_conj_planta"/><!--FIM:CONJ-->\r
    <!--INI:BT-->\r
    <layer id="kit_bt_planta"/><!--FIM:BT-->\r
    <!--INI:MT-->\r
    <layer id="kit_mt_planta"/><!--FIM:MT-->\r
    <!--INI:LIMPEZA-->\r
    <layer id="kit_limpeza_planta"/><!--FIM:LIMPEZA-->\r
    <!--INI:FAIXA-->\r
    <layer id="kit_faixa_planta"/><!--FIM:FAIXA-->\r
    <!--INI:AGUA-->\r
    <layer id="kit_agua_planta"/><!--FIM:AGUA-->\r
    <!--INI:APP-->\r
    <layer id="kit_app_planta"/><!--FIM:APP-->\r
    <!--INI:AREA-->\r
    <layer id="kit_area_0_planta"/><!--FIM:AREA-->\r
    <!--INI:MUNICIPIO-->\r
    <layer id="kit_municipio_planta"/><!--FIM:MUNICIPIO-->\r
    <layer id="kit_municipios_planta"/>\r
    <layer id="kit_estados_planta"/>\r
    <layer id="kit_quadro_planta"/>\r
    <layer id="kit_foto_zoom_planta"/>\r
    <layer id="kit_foto_planta"/>\r
  </layerorder>\r
  <labelEngineSettings/>\r
  <properties>\r
    <Digitizing>\r
      <AvoidIntersectionsMode type="int">0</AvoidIntersectionsMode>\r
    </Digitizing>\r
    <Gui>\r
      <CanvasColorBluePart type="int">255</CanvasColorBluePart>\r
      <CanvasColorGreenPart type="int">255</CanvasColorGreenPart>\r
      <CanvasColorRedPart type="int">255</CanvasColorRedPart>\r
      <SelectionColorAlphaPart type="int">255</SelectionColorAlphaPart>\r
      <SelectionColorBluePart type="int">0</SelectionColorBluePart>\r
      <SelectionColorGreenPart type="int">255</SelectionColorGreenPart>\r
      <SelectionColorRedPart type="int">255</SelectionColorRedPart>\r
    </Gui>\r
    <Measurement>\r
      <AreaUnits type="QString">m2</AreaUnits>\r
      <DistanceUnits type="QString">meters</DistanceUnits>\r
      <ScaleMethod type="QString">HorizontalMiddle</ScaleMethod>\r
    </Measurement>\r
    <PAL>\r
      <CandidatesLinePerCM type="double">5</CandidatesLinePerCM>\r
      <CandidatesPolygonPerCM type="double">2.5</CandidatesPolygonPerCM>\r
      <DrawLabelMetrics type="bool">false</DrawLabelMetrics>\r
      <DrawRectOnly type="bool">false</DrawRectOnly>\r
      <DrawUnplaced type="bool">false</DrawUnplaced>\r
      <PlacementEngineVersion type="int">1</PlacementEngineVersion>\r
      <SearchMethod type="int">0</SearchMethod>\r
      <ShowingAllLabels type="bool">false</ShowingAllLabels>\r
      <ShowingCandidates type="bool">false</ShowingCandidates>\r
      <ShowingPartialsLabels type="bool">true</ShowingPartialsLabels>\r
      <TextFormat type="int">0</TextFormat>\r
      <UnplacedColor type="QString">255,0,0,255,rgb:1,0,0,1</UnplacedColor>\r
    </PAL>\r
    <Paths>\r
      <Absolute type="bool">false</Absolute>\r
    </Paths>\r
    <PositionPrecision>\r
      <Automatic type="bool">true</Automatic>\r
      <DecimalPlaces type="int">2</DecimalPlaces>\r
    </PositionPrecision>\r
    <SpatialRefSys>\r
      <ProjectionsEnabled type="int">1</ProjectionsEnabled>\r
    </SpatialRefSys>\r
    <Variables>\r
      <variableNames type="QStringList">\r
        <value>kit_folha_etiquetas</value>\r
      </variableNames>\r
      <variableValues type="QStringList">\r
        <value>1</value>\r
      </variableValues>\r
    </Variables>\r
  </properties>\r
  <dataDefinedServerProperties>\r
    <Option type="Map">\r
      <Option name="name" type="QString" value=""/>\r
      <Option name="properties"/>\r
      <Option name="type" type="QString" value="collection"/>\r
    </Option>\r
  </dataDefinedServerProperties>\r
  <visibility-presets/>\r
  <transformContext/>\r
  <projectMetadata>\r
    <identifier/>\r
    <parentidentifier/>\r
    <language/>\r
    <type/>\r
    <title>{{OS}} PLANTA</title>\r
    <abstract/>\r
    <links/>\r
    <dates>\r
      </dates>\r
    <author></author>\r
    </projectMetadata>\r
  <Annotations/>\r
  <Layouts>\r
    <Layout name="PLANTA" printResolution="300" units="mm" worldFileMap="">\r
      <Snapper snapToGrid="0" snapToGuides="1" snapToItems="1" tolerance="5"/>\r
      <Grid offsetUnits="mm" offsetX="0" offsetY="0" resUnits="mm" resolution="10"/>\r
      <PageCollection>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000096}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
              <Option name="joinstyle" type="QString" value="miter"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="35,35,35,255,rgb:0.1372549,0.1372549,0.1372549,1"/>\r
              <Option name="outline_style" type="QString" value="no"/>\r
              <Option name="outline_width" type="QString" value="0.26"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="solid"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <LayoutItem background="true" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="0,0,mm" positionLock="false" positionOnPage="0,0,mm" referencePoint="0" size="297,420,mm" templateUuid="{00000000-0000-0000-0000-000000000097}" type="65638" uuid="{00000000-0000-0000-0000-000000000097}" visibility="1" zValue="0">\r
          <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
          <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
          <LayoutObject>\r
            <dataDefinedProperties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dataDefinedProperties>\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </LayoutObject>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000098}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                <Option name="joinstyle" type="QString" value="miter"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="35,35,35,255,rgb:0.1372549,0.1372549,0.1372549,1"/>\r
                <Option name="outline_style" type="QString" value="no"/>\r
                <Option name="outline_width" type="QString" value="0.26"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </LayoutItem>\r
        <GuideCollection visible="1"/>\r
      </PageCollection>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item070" itemRotation="0" labelText="{{RT}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="250,398.099,mm" positionLock="false" positionOnPage="250,398.099,mm" referencePoint="0" size="33,2.73,mm" templateUuid="{00000000-0000-0000-0000-000000000099}" type="65641" uuid="{00000000-0000-0000-0000-000000000099}" valign="32" visibility="1" zValue="76">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.1000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item069" itemRotation="0" labelText="{{DATA}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="229,398.099,mm" positionLock="false" positionOnPage="229,398.099,mm" referencePoint="0" size="19,2.73,mm" templateUuid="{00000000-0000-0000-0000-000000000100}" type="65641" uuid="{00000000-0000-0000-0000-000000000100}" valign="32" visibility="1" zValue="75">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.1000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item068" itemRotation="0" labelText="PROJETO INICIAL" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="158,398.099,mm" positionLock="false" positionOnPage="158,398.099,mm" referencePoint="0" size="66,2.73,mm" templateUuid="{00000000-0000-0000-0000-000000000101}" type="65641" uuid="{00000000-0000-0000-0000-000000000101}" valign="32" visibility="1" zValue="74">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.1000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item067" itemRotation="0" labelText="00" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="149.5,398.099,mm" positionLock="false" positionOnPage="149.5,398.099,mm" referencePoint="0" size="6,2.73,mm" templateUuid="{00000000-0000-0000-0000-000000000102}" type="65641" uuid="{00000000-0000-0000-0000-000000000102}" valign="32" visibility="1" zValue="73">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.1000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item066" itemRotation="0" labelText="PROJETO" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="250,387.881,mm" positionLock="false" positionOnPage="250,387.881,mm" referencePoint="0" size="30,2.47,mm" templateUuid="{00000000-0000-0000-0000-000000000103}" type="65641" uuid="{00000000-0000-0000-0000-000000000103}" valign="32" visibility="1" zValue="72">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="1.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item065" itemRotation="0" labelText="DATA" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="222,387.881,mm" positionLock="false" positionOnPage="222,387.881,mm" referencePoint="0" size="30,2.47,mm" templateUuid="{00000000-0000-0000-0000-000000000104}" type="65641" uuid="{00000000-0000-0000-0000-000000000104}" valign="32" visibility="1" zValue="71">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="1.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item064" itemRotation="0" labelText="DESCRIÇÃO DA REVISÃO" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="175,387.881,mm" positionLock="false" positionOnPage="175,387.881,mm" referencePoint="0" size="30,2.47,mm" templateUuid="{00000000-0000-0000-0000-000000000105}" type="65641" uuid="{00000000-0000-0000-0000-000000000105}" valign="32" visibility="1" zValue="70">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="1.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item063" itemRotation="0" labelText="REV" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="148,387.881,mm" positionLock="false" positionOnPage="148,387.881,mm" referencePoint="0" size="7,2.47,mm" templateUuid="{00000000-0000-0000-0000-000000000106}" type="65641" uuid="{00000000-0000-0000-0000-000000000106}" valign="32" visibility="1" zValue="69">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="1.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item062" itemRotation="0" labelText="COORDENADAS UTM / DATUM SIRGAS 2000 / ZONA 24S" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="155,381.318,mm" positionLock="false" positionOnPage="155,381.318,mm" referencePoint="0" size="126,2.99,mm" templateUuid="{00000000-0000-0000-0000-000000000107}" type="65641" uuid="{00000000-0000-0000-0000-000000000107}" valign="32" visibility="1" zValue="68">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2999999999999998" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item061" itemRotation="0" labelText="PROJETO GEORREFERENCIADO" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="155,377.918,mm" positionLock="false" positionOnPage="155,377.918,mm" referencePoint="0" size="126,2.99,mm" templateUuid="{00000000-0000-0000-0000-000000000108}" type="65641" uuid="{00000000-0000-0000-0000-000000000108}" valign="32" visibility="1" zValue="67">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2999999999999998" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item060" itemRotation="0" labelText="TÍTULO:" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="150,374.69,mm" positionLock="false" positionOnPage="150,374.69,mm" referencePoint="0" size="20,2.6,mm" templateUuid="{00000000-0000-0000-0000-000000000109}" type="65641" uuid="{00000000-0000-0000-0000-000000000109}" valign="32" visibility="1" zValue="66">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item059" itemRotation="0" labelText="{{LINHA}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="165,367.738,mm" positionLock="false" positionOnPage="165,367.738,mm" referencePoint="0" size="116,3.25,mm" templateUuid="{00000000-0000-0000-0000-000000000110}" type="65641" uuid="{00000000-0000-0000-0000-000000000110}" valign="32" visibility="1" zValue="65">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.5" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item058" itemRotation="0" labelText="LINHA DE DISTRIBUIÇÃO DE MÉDIA E BAIXA TENSÃO:" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="150,362.69,mm" positionLock="false" positionOnPage="150,362.69,mm" referencePoint="0" size="130,2.6,mm" templateUuid="{00000000-0000-0000-0000-000000000111}" type="65641" uuid="{00000000-0000-0000-0000-000000000111}" valign="32" visibility="1" zValue="64">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item057" itemRotation="0" labelText="MV Operating Unit Ceará" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="210,347.647,mm" positionLock="false" positionOnPage="210,347.647,mm" referencePoint="0" size="72,3.38,mm" templateUuid="{00000000-0000-0000-0000-000000000112}" type="65641" uuid="{00000000-0000-0000-0000-000000000112}" valign="32" visibility="1" zValue="63">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item056" itemRotation="0" labelText="MV Operating Unit Brazil" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="210,343.647,mm" positionLock="false" positionOnPage="210,343.647,mm" referencePoint="0" size="72,3.38,mm" templateUuid="{00000000-0000-0000-0000-000000000113}" type="65641" uuid="{00000000-0000-0000-0000-000000000113}" valign="32" visibility="1" zValue="62">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <!--INI:LOGO_ENEL-->\r
      <LayoutItem anchorPoint="4" background="false" blendMode="0" excludeFromExports="0" file="./logo-enel.png" frame="false" frameJoinStyle="miter" groupUuid="" id="logo_enel" itemRotation="0" mapUuid="" mode="1" northMode="0" northOffset="0" opacity="1" outlineWidthM="0.3,mm" pictureHeight="12.65" pictureRotation="0" pictureWidth="46" position="156,339,mm" positionLock="false" positionOnPage="156,339,mm" referencePoint="0" resizeMode="0" size="46,18,mm" svgBorderColor="0,0,0,255,rgb:0,0,0,1" svgBorderWidth="0.2" svgFillColor="255,255,255,255,rgb:1,1,1,1" templateUuid="{00000000-0000-0000-0000-000000000114}" type="65640" uuid="{00000000-0000-0000-0000-000000000114}" visibility="1" zValue="61">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
      </LayoutItem><!--FIM:LOGO_ENEL-->\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item054" itemRotation="0" labelText="{{RT_EMAIL}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="185,329.609,mm" positionLock="false" positionOnPage="185,329.609,mm" referencePoint="0" size="96,2.86,mm" templateUuid="{00000000-0000-0000-0000-000000000115}" type="65641" uuid="{00000000-0000-0000-0000-000000000115}" valign="32" visibility="1" zValue="60">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2000000000000002" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item053" itemRotation="0" labelText="CREA {{RT_REGISTRO}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="185,325.738,mm" positionLock="false" positionOnPage="185,325.738,mm" referencePoint="0" size="96,3.25,mm" templateUuid="{00000000-0000-0000-0000-000000000116}" type="65641" uuid="{00000000-0000-0000-0000-000000000116}" valign="32" visibility="1" zValue="59">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.5" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item052" itemRotation="0" labelText="Engenheiro Eletricista" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="185,321.738,mm" positionLock="false" positionOnPage="185,321.738,mm" referencePoint="0" size="96,3.25,mm" templateUuid="{00000000-0000-0000-0000-000000000117}" type="65641" uuid="{00000000-0000-0000-0000-000000000117}" valign="32" visibility="1" zValue="58">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.5" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item051" itemRotation="0" labelText="{{RT}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="185,317.375,mm" positionLock="false" positionOnPage="185,317.375,mm" referencePoint="0" size="96,3.77,mm" templateUuid="{00000000-0000-0000-0000-000000000118}" type="65641" uuid="{00000000-0000-0000-0000-000000000118}" valign="32" visibility="1" zValue="57">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="75" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item050" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="196,316,mm" positionLock="false" positionOnPage="196,316,mm" referencePoint="0" size="74,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000119}" type="65645" uuid="{00000000-0000-0000-0000-000000000119}" visibility="1" zValue="56">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000120}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.25"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="74" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <!--INI:ASSINATURA-->\r
      <LayoutItem anchorPoint="4" background="false" blendMode="0" excludeFromExports="0" file="./assinatura.png" frame="false" frameJoinStyle="miter" groupUuid="" id="assinatura" itemRotation="0" mapUuid="" mode="1" northMode="0" northOffset="0" opacity="1" outlineWidthM="0.3,mm" pictureHeight="15" pictureRotation="0" pictureWidth="52.5" position="206,300.5,mm" positionLock="false" positionOnPage="206,300.5,mm" referencePoint="0" resizeMode="0" size="54,15,mm" svgBorderColor="0,0,0,255,rgb:0,0,0,1" svgBorderWidth="0.2" svgFillColor="255,255,255,255,rgb:1,1,1,1" templateUuid="{00000000-0000-0000-0000-000000000121}" type="65640" uuid="{00000000-0000-0000-0000-000000000121}" visibility="1" zValue="55">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
      </LayoutItem><!--FIM:ASSINATURA-->\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="escala_carimbo" itemRotation="0" labelText="1:[% format_number(&quot;escala&quot;,0,'pt') %]" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="157,328.647,mm" positionLock="false" positionOnPage="157,328.647,mm" referencePoint="0" size="24,3.38,mm" templateUuid="{00000000-0000-0000-0000-000000000122}" type="65641" uuid="{00000000-0000-0000-0000-000000000122}" valign="32" visibility="1" zValue="54">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item047" itemRotation="0" labelText="{{DATA}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="155,302.647,mm" positionLock="false" positionOnPage="155,302.647,mm" referencePoint="0" size="26,3.38,mm" templateUuid="{00000000-0000-0000-0000-000000000123}" type="65641" uuid="{00000000-0000-0000-0000-000000000123}" valign="32" visibility="1" zValue="53">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item046" itemRotation="0" labelText="ESCALA:" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="150,323.509,mm" positionLock="false" positionOnPage="150,323.509,mm" referencePoint="0" size="20,2.86,mm" templateUuid="{00000000-0000-0000-0000-000000000124}" type="65641" uuid="{00000000-0000-0000-0000-000000000124}" valign="32" visibility="1" zValue="52">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2000000000000002" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item045" itemRotation="0" labelText="REVISÃO:" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="150,310.509,mm" positionLock="false" positionOnPage="150,310.509,mm" referencePoint="0" size="20,2.86,mm" templateUuid="{00000000-0000-0000-0000-000000000125}" type="65641" uuid="{00000000-0000-0000-0000-000000000125}" valign="32" visibility="1" zValue="51">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2000000000000002" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item044" itemRotation="0" labelText="PROJETO:" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="184,297.509,mm" positionLock="false" positionOnPage="184,297.509,mm" referencePoint="0" size="20,2.86,mm" templateUuid="{00000000-0000-0000-0000-000000000126}" type="65641" uuid="{00000000-0000-0000-0000-000000000126}" valign="32" visibility="1" zValue="50">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2000000000000002" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item043" itemRotation="0" labelText="DATA:" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="150,297.509,mm" positionLock="false" positionOnPage="150,297.509,mm" referencePoint="0" size="20,2.86,mm" templateUuid="{00000000-0000-0000-0000-000000000127}" type="65641" uuid="{00000000-0000-0000-0000-000000000127}" valign="32" visibility="1" zValue="49">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2000000000000002" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item042" itemRotation="0" labelText="{{EMPRESA_EMAIL}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="236,292.281,mm" positionLock="false" positionOnPage="236,292.281,mm" referencePoint="0" size="46,2.47,mm" templateUuid="{00000000-0000-0000-0000-000000000128}" type="65641" uuid="{00000000-0000-0000-0000-000000000128}" valign="32" visibility="1" zValue="48">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="1.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item041" itemRotation="0" labelText="CNPJ {{EMPRESA_CNPJ}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="236,289.281,mm" positionLock="false" positionOnPage="236,289.281,mm" referencePoint="0" size="46,2.47,mm" templateUuid="{00000000-0000-0000-0000-000000000129}" type="65641" uuid="{00000000-0000-0000-0000-000000000129}" valign="32" visibility="1" zValue="47">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="1.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item040" itemRotation="0" labelText="{{EMPRESA_ENDERECO}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="236,286.281,mm" positionLock="false" positionOnPage="236,286.281,mm" referencePoint="0" size="46,2.47,mm" templateUuid="{00000000-0000-0000-0000-000000000130}" type="65641" uuid="{00000000-0000-0000-0000-000000000130}" valign="32" visibility="1" zValue="46">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="1.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item039" itemRotation="0" labelText="{{EMPRESA}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="236,283.281,mm" positionLock="false" positionOnPage="236,283.281,mm" referencePoint="0" size="46,2.47,mm" templateUuid="{00000000-0000-0000-0000-000000000131}" type="65641" uuid="{00000000-0000-0000-0000-000000000131}" valign="32" visibility="1" zValue="45">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="1.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <!--INI:LOGO_EMPRESA-->\r
      <LayoutItem anchorPoint="4" background="false" blendMode="0" excludeFromExports="0" file="./logo-empresa.png" frame="false" frameJoinStyle="miter" groupUuid="" id="logo_empresa" itemRotation="0" mapUuid="" mode="1" northMode="0" northOffset="0" opacity="1" outlineWidthM="0.3,mm" pictureHeight="11" pictureRotation="0" pictureWidth="40" position="151,283,mm" positionLock="false" positionOnPage="151,283,mm" referencePoint="0" resizeMode="0" size="40,11,mm" svgBorderColor="0,0,0,255,rgb:0,0,0,1" svgBorderWidth="0.2" svgFillColor="255,255,255,255,rgb:1,1,1,1" templateUuid="{00000000-0000-0000-0000-000000000132}" type="65640" uuid="{00000000-0000-0000-0000-000000000132}" visibility="1" zValue="44">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
      </LayoutItem><!--FIM:LOGO_EMPRESA-->\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item037" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="248,385,mm" positionLock="false" positionOnPage="248,385,mm" referencePoint="0" size="0,21,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000133}" type="65645" uuid="{00000000-0000-0000-0000-000000000133}" visibility="1" zValue="43">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000134}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="0" y="21"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item036" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="226,385,mm" positionLock="false" positionOnPage="226,385,mm" referencePoint="0" size="0,21,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000135}" type="65645" uuid="{00000000-0000-0000-0000-000000000135}" visibility="1" zValue="42">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000136}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="0" y="21"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item035" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="155,385,mm" positionLock="false" positionOnPage="155,385,mm" referencePoint="0" size="0,21,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000137}" type="65645" uuid="{00000000-0000-0000-0000-000000000137}" visibility="1" zValue="41">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000138}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="0" y="21"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item034" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="148,392,mm" positionLock="false" positionOnPage="148,392,mm" referencePoint="0" size="135,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000139}" type="65645" uuid="{00000000-0000-0000-0000-000000000139}" visibility="1" zValue="40">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000140}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="135" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item033" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="148,385,mm" positionLock="false" positionOnPage="148,385,mm" referencePoint="0" size="135,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000141}" type="65645" uuid="{00000000-0000-0000-0000-000000000141}" visibility="1" zValue="39">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000142}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="135" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item032" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="148,373,mm" positionLock="false" positionOnPage="148,373,mm" referencePoint="0" size="135,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000143}" type="65645" uuid="{00000000-0000-0000-0000-000000000143}" visibility="1" zValue="38">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000144}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="135" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item031" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="148,361,mm" positionLock="false" positionOnPage="148,361,mm" referencePoint="0" size="135,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000145}" type="65645" uuid="{00000000-0000-0000-0000-000000000145}" visibility="1" zValue="37">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000146}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="135" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item030" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="148,334,mm" positionLock="false" positionOnPage="148,334,mm" referencePoint="0" size="135,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000147}" type="65645" uuid="{00000000-0000-0000-0000-000000000147}" visibility="1" zValue="36">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000148}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="135" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item029" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="148,322,mm" positionLock="false" positionOnPage="148,322,mm" referencePoint="0" size="34,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000149}" type="65645" uuid="{00000000-0000-0000-0000-000000000149}" visibility="1" zValue="35">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000150}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="34" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item028" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="148,309,mm" positionLock="false" positionOnPage="148,309,mm" referencePoint="0" size="34,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000151}" type="65645" uuid="{00000000-0000-0000-0000-000000000151}" visibility="1" zValue="34">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000152}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="34" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item027" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="182,296,mm" positionLock="false" positionOnPage="182,296,mm" referencePoint="0" size="0,38,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000153}" type="65645" uuid="{00000000-0000-0000-0000-000000000153}" visibility="1" zValue="33">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000154}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="0" y="38"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item026" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="148,296,mm" positionLock="false" positionOnPage="148,296,mm" referencePoint="0" size="135,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000155}" type="65645" uuid="{00000000-0000-0000-0000-000000000155}" visibility="1" zValue="32">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000156}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="135" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" hideBackgroundIfEmpty="0" hidePageIfEmpty="0" id="quadro" itemRotation="0" multiFrame="{00000000-0000-0000-0000-000000000157}" multiFrameTemplateUuid="{00000000-0000-0000-0000-000000000157}" opacity="1" outlineWidthM="0.3,mm" position="15,346,mm" positionLock="false" positionOnPage="15,346,mm" referencePoint="0" sectionHeight="60" sectionWidth="133" sectionX="0" sectionY="0" size="133,60,mm" templateUuid="{00000000-0000-0000-0000-000000000158}" type="65647" uuid="{00000000-0000-0000-0000-000000000158}" visibility="1" zValue="31">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item025" itemRotation="0" labelText="(m e ha)" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="113.5,341.785,mm" positionLock="false" positionOnPage="113.5,341.785,mm" referencePoint="0" size="34,3.9,mm" templateUuid="{00000000-0000-0000-0000-000000000159}" type="65641" uuid="{00000000-0000-0000-0000-000000000159}" valign="32" visibility="1" zValue="30">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="3" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item024" itemRotation="0" labelText="MEDIDA" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="113.5,337.785,mm" positionLock="false" positionOnPage="113.5,337.785,mm" referencePoint="0" size="34,3.9,mm" templateUuid="{00000000-0000-0000-0000-000000000160}" type="65641" uuid="{00000000-0000-0000-0000-000000000160}" valign="32" visibility="1" zValue="29">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="3" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item023" itemRotation="0" labelText="CARACTERÍSTICAS AMBIENTAIS" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="16,339.423,mm" positionLock="false" positionOnPage="16,339.423,mm" referencePoint="0" size="96,4.42,mm" templateUuid="{00000000-0000-0000-0000-000000000161}" type="65641" uuid="{00000000-0000-0000-0000-000000000161}" valign="32" visibility="1" zValue="28">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="3.3999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item022" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="113,335,mm" positionLock="false" positionOnPage="113,335,mm" referencePoint="0" size="0,11,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000162}" type="65645" uuid="{00000000-0000-0000-0000-000000000162}" visibility="1" zValue="27">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000163}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="0" y="11"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item021" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="15,335,mm" positionLock="false" positionOnPage="15,335,mm" referencePoint="0" size="133,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000164}" type="65645" uuid="{00000000-0000-0000-0000-000000000164}" visibility="1" zValue="26">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000165}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="133" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="1" htmlState="0" id="item020" itemRotation="0" labelText="DP   DOMÍNIO PÚBLICO" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="19,328.918,mm" positionLock="false" positionOnPage="19,328.918,mm" referencePoint="0" size="80,2.99,mm" templateUuid="{00000000-0000-0000-0000-000000000166}" type="65641" uuid="{00000000-0000-0000-0000-000000000166}" valign="32" visibility="1" zValue="25">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2999999999999998" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item019" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="15,325.5,mm" positionLock="false" positionOnPage="15,325.5,mm" referencePoint="0" size="133,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000167}" type="65645" uuid="{00000000-0000-0000-0000-000000000167}" visibility="1" zValue="24">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000168}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="133" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item018" itemRotation="0" labelText="OBSERVAÇÕES" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="51.5,321.647,mm" positionLock="false" positionOnPage="51.5,321.647,mm" referencePoint="0" size="60,3.38,mm" templateUuid="{00000000-0000-0000-0000-000000000169}" type="65641" uuid="{00000000-0000-0000-0000-000000000169}" valign="32" visibility="1" zValue="23">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item017" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="15,320,mm" positionLock="false" positionOnPage="15,320,mm" referencePoint="0" size="133,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000170}" type="65645" uuid="{00000000-0000-0000-0000-000000000170}" visibility="1" zValue="22">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000171}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="133" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" boxSpace="1.2" columnCount="2" columnSpace="4" equalColumnWidth="1" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="legenda" itemRotation="0" legendFilterByAtlas="0" maxSymbolSize="0" minSymbolSize="0" opacity="1" outlineWidthM="0.3,mm" position="15.5,286.3,mm" positionLock="false" positionOnPage="15.5,286.3,mm" rasterBorder="1" rasterBorderColor="0,0,0,255,rgb:0,0,0,1" rasterBorderWidth="0" referencePoint="0" resizeToContents="0" size="132,33.4,mm" splitLayer="0" symbolAlignment="1" symbolHeight="2.4" symbolWidth="14" templateUuid="{00000000-0000-0000-0000-000000000172}" title="" titleAlignment="1" type="65642" uuid="{00000000-0000-0000-0000-000000000172}" visibility="1" wmsLegendHeight="25" wmsLegendWidth="50" wrapChar="" zValue="21">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <styles>\r
          <style alignment="1" indent="0" marginBottom="3.5" name="title">\r
            <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="MS Shell Dlg 2" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="16" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="Point" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1.1000000000000001" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="0,0,0,255,rgb:0,0,0,1" textOpacity="1" textOrientation="horizontal">\r
              <families/>\r
              <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
              <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
              <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
                <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                  <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                    <Option type="Map">\r
                      <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                      <Option name="joinstyle" type="QString" value="bevel"/>\r
                      <Option name="offset" type="QString" value="0,0"/>\r
                      <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="offset_unit" type="QString" value="MM"/>\r
                      <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                      <Option name="outline_style" type="QString" value="no"/>\r
                      <Option name="outline_width" type="QString" value="0"/>\r
                      <Option name="outline_width_unit" type="QString" value="MM"/>\r
                      <Option name="style" type="QString" value="solid"/>\r
                    </Option>\r
                    <data_defined_properties>\r
                      <Option type="Map">\r
                        <Option name="name" type="QString" value=""/>\r
                        <Option name="properties"/>\r
                        <Option name="type" type="QString" value="collection"/>\r
                      </Option>\r
                    </data_defined_properties>\r
                  </layer>\r
                </symbol>\r
              </background>\r
              <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
              <dd_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </dd_properties>\r
            </text-style>\r
          </style>\r
          <style alignment="1" indent="0" marginTop="3" name="group">\r
            <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="MS Shell Dlg 2" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="14" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="Point" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1.1000000000000001" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="0,0,0,255,rgb:0,0,0,1" textOpacity="1" textOrientation="horizontal">\r
              <families/>\r
              <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
              <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
              <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
                <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                  <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                    <Option type="Map">\r
                      <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                      <Option name="joinstyle" type="QString" value="bevel"/>\r
                      <Option name="offset" type="QString" value="0,0"/>\r
                      <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="offset_unit" type="QString" value="MM"/>\r
                      <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                      <Option name="outline_style" type="QString" value="no"/>\r
                      <Option name="outline_width" type="QString" value="0"/>\r
                      <Option name="outline_width_unit" type="QString" value="MM"/>\r
                      <Option name="style" type="QString" value="solid"/>\r
                    </Option>\r
                    <data_defined_properties>\r
                      <Option type="Map">\r
                        <Option name="name" type="QString" value=""/>\r
                        <Option name="properties"/>\r
                        <Option name="type" type="QString" value="collection"/>\r
                      </Option>\r
                    </data_defined_properties>\r
                  </layer>\r
                </symbol>\r
              </background>\r
              <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
              <dd_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </dd_properties>\r
            </text-style>\r
          </style>\r
          <style alignment="1" indent="0" marginTop="3" name="subgroup">\r
            <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2000000000000002" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
              <families/>\r
              <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
              <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
              <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
                <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                  <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                    <Option type="Map">\r
                      <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                      <Option name="joinstyle" type="QString" value="bevel"/>\r
                      <Option name="offset" type="QString" value="0,0"/>\r
                      <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="offset_unit" type="QString" value="MM"/>\r
                      <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                      <Option name="outline_style" type="QString" value="no"/>\r
                      <Option name="outline_width" type="QString" value="0"/>\r
                      <Option name="outline_width_unit" type="QString" value="MM"/>\r
                      <Option name="style" type="QString" value="solid"/>\r
                    </Option>\r
                    <data_defined_properties>\r
                      <Option type="Map">\r
                        <Option name="name" type="QString" value=""/>\r
                        <Option name="properties"/>\r
                        <Option name="type" type="QString" value="collection"/>\r
                      </Option>\r
                    </data_defined_properties>\r
                  </layer>\r
                </symbol>\r
              </background>\r
              <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
              <dd_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </dd_properties>\r
            </text-style>\r
          </style>\r
          <style alignment="1" indent="0" marginTop="0.9" name="symbol">\r
            <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="MS Shell Dlg 2" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="10" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="Point" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="0,0,0,255,rgb:0,0,0,1" textOpacity="1" textOrientation="horizontal">\r
              <families/>\r
              <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
              <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
              <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
                <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                  <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                    <Option type="Map">\r
                      <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                      <Option name="joinstyle" type="QString" value="bevel"/>\r
                      <Option name="offset" type="QString" value="0,0"/>\r
                      <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="offset_unit" type="QString" value="MM"/>\r
                      <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                      <Option name="outline_style" type="QString" value="no"/>\r
                      <Option name="outline_width" type="QString" value="0"/>\r
                      <Option name="outline_width_unit" type="QString" value="MM"/>\r
                      <Option name="style" type="QString" value="solid"/>\r
                    </Option>\r
                    <data_defined_properties>\r
                      <Option type="Map">\r
                        <Option name="name" type="QString" value=""/>\r
                        <Option name="properties"/>\r
                        <Option name="type" type="QString" value="collection"/>\r
                      </Option>\r
                    </data_defined_properties>\r
                  </layer>\r
                </symbol>\r
              </background>\r
              <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
              <dd_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </dd_properties>\r
            </text-style>\r
          </style>\r
          <style alignment="1" indent="0" marginLeft="2" marginTop="0.9" name="symbolLabel">\r
            <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.2000000000000002" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
              <families/>\r
              <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
              <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
              <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
                <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                  <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                    <Option type="Map">\r
                      <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                      <Option name="joinstyle" type="QString" value="bevel"/>\r
                      <Option name="offset" type="QString" value="0,0"/>\r
                      <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                      <Option name="offset_unit" type="QString" value="MM"/>\r
                      <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                      <Option name="outline_style" type="QString" value="no"/>\r
                      <Option name="outline_width" type="QString" value="0"/>\r
                      <Option name="outline_width_unit" type="QString" value="MM"/>\r
                      <Option name="style" type="QString" value="solid"/>\r
                    </Option>\r
                    <data_defined_properties>\r
                      <Option type="Map">\r
                        <Option name="name" type="QString" value=""/>\r
                        <Option name="properties"/>\r
                        <Option name="type" type="QString" value="collection"/>\r
                      </Option>\r
                    </data_defined_properties>\r
                  </layer>\r
                </symbol>\r
              </background>\r
              <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
              <dd_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </dd_properties>\r
            </text-style>\r
          </style>\r
        </styles>\r
        <layer-tree-group>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
          <!--INI:BT-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_bt_planta" legend_exp="" legend_split_behavior="0" name="TRECHO A CONSTRUIR BT" patch_size="-1,-1" providerKey="ogr" source="./BT.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:BT-->\r
          <!--INI:MT-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_mt_planta" legend_exp="" legend_split_behavior="0" name="TRECHO A CONSTRUIR MT" patch_size="-1,-1" providerKey="ogr" source="./MT.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:MT-->\r
          <!--INI:CONJ-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_conj_planta" legend_exp="" legend_split_behavior="0" name="TRECHO A CONSTRUIR CONJUGADA" patch_size="-1,-1" providerKey="ogr" source="./CONJ.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:CONJ-->\r
          <!--INI:POSTES-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_postes_planta" legend_exp="" legend_split_behavior="0" name="POSTE NOVO" patch_size="-1,-1" providerKey="ogr" source="./POSTES.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:POSTES-->\r
          <!--INI:APP-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_app_planta" legend_exp="" legend_split_behavior="0" name="ÁREA DE PRESERVAÇÃO PERMANENTE (APP)" patch_size="-1,-1" providerKey="ogr" source="./APP.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:APP-->\r
          <!--INI:AGUA-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_agua_planta" legend_exp="" legend_split_behavior="0" name="RIOS / LAGOAS / AÇUDES" patch_size="-1,-1" providerKey="ogr" source="./AGUA.geojson">\r
            <customproperties>\r
              <Option type="Map">\r
                <Option name="legend/label-0" type="QString" value="RIOS / LAGOAS / AÇUDES"/>\r
                <Option name="legend/node-order" type="QString" value="0"/>\r
                <Option name="legend/title-style" type="QString" value="hidden"/>\r
              </Option>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:AGUA-->\r
          <!--INI:AREA-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_area_0_planta" legend_exp="" legend_split_behavior="0" name="{{AREA_NOME}}" patch_size="-1,-1" providerKey="ogr" source="./{{AREA_ARQUIVO}}">\r
            <customproperties>\r
              <Option type="Map">\r
                <Option name="legend/label-0" type="QString" value="{{AREA_NOME}}"/>\r
                <Option name="legend/node-order" type="QString" value="0"/>\r
                <Option name="legend/title-style" type="QString" value="hidden"/>\r
              </Option>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:AREA-->\r
          <!--INI:LIMPEZA-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_limpeza_planta" legend_exp="" legend_split_behavior="0" name="LIMPEZA DE FAIXA" patch_size="-1,-1" providerKey="ogr" source="./LIMPEZA.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:LIMPEZA-->\r
          <!--INI:FAIXA-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_faixa_planta" legend_exp="" legend_split_behavior="0" name="REDE EM ÁREA - POLÍGONO" patch_size="-1,-1" providerKey="ogr" source="./FAIXA.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:FAIXA-->\r
          <!--INI:PODA-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_poda_planta" legend_exp="" legend_split_behavior="0" name="PODA" patch_size="-1,-1" providerKey="ogr" source="./PODA.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:PODA-->\r
          <!--INI:SUPRESSAO-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_supressao_planta" legend_exp="" legend_split_behavior="0" name="SUPRESSÃO" patch_size="-1,-1" providerKey="ogr" source="./SUPRESSAO.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:SUPRESSAO-->\r
          <!--INI:UC-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_uc_planta" legend_exp="" legend_split_behavior="0" name="UC" patch_size="-1,-1" providerKey="ogr" source="./UC.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:UC-->\r
          <!--INI:MUNICIPIO-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_municipio_planta" legend_exp="" legend_split_behavior="0" name="MUNICÍPIO DE {{MUNICIPIO}}" patch_size="-1,-1" providerKey="ogr" source="./MUNICIPIO.geojson">\r
            <customproperties>\r
              <Option type="Map">\r
                <Option name="legend/custom-symbol-0" type="QString" value="&lt;symbol alpha=&quot;1&quot; clip_to_extent=&quot;1&quot; force_rhr=&quot;0&quot; frame_rate=&quot;10&quot; is_animated=&quot;0&quot; name=&quot;custom symbol&quot; type=&quot;fill&quot;&gt;&#10; &lt;data_defined_properties&gt;&#10;  &lt;Option type=&quot;Map&quot;&gt;&#10;   &lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&#10;   &lt;Option name=&quot;properties&quot;/&gt;&#10;   &lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&#10;  &lt;/Option&gt;&#10; &lt;/data_defined_properties&gt;&#10; &lt;layer class=&quot;SimpleFill&quot; enabled=&quot;1&quot; id=&quot;{00000000-0000-0000-0000-000000000173}&quot; locked=&quot;0&quot; pass=&quot;0&quot;&gt;&#10;  &lt;Option type=&quot;Map&quot;&gt;&#10;   &lt;Option name=&quot;border_width_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&#10;   &lt;Option name=&quot;color&quot; type=&quot;QString&quot; value=&quot;255,0,255,255,rgb:1,0,1,1&quot;/&gt;&#10;   &lt;Option name=&quot;joinstyle&quot; type=&quot;QString&quot; value=&quot;bevel&quot;/&gt;&#10;   &lt;Option name=&quot;offset&quot; type=&quot;QString&quot; value=&quot;0,0&quot;/&gt;&#10;   &lt;Option name=&quot;offset_map_unit_scale&quot; type=&quot;QString&quot; value=&quot;3x:0,0,0,0,0,0&quot;/&gt;&#10;   &lt;Option name=&quot;offset_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&#10;   &lt;Option name=&quot;outline_color&quot; type=&quot;QString&quot; value=&quot;35,35,35,255,rgb:0.1372549,0.1372549,0.1372549,1&quot;/&gt;&#10;   &lt;Option name=&quot;outline_style&quot; type=&quot;QString&quot; value=&quot;no&quot;/&gt;&#10;   &lt;Option name=&quot;outline_width&quot; type=&quot;QString&quot; value=&quot;0.26&quot;/&gt;&#10;   &lt;Option name=&quot;outline_width_unit&quot; type=&quot;QString&quot; value=&quot;MM&quot;/&gt;&#10;   &lt;Option name=&quot;style&quot; type=&quot;QString&quot; value=&quot;solid&quot;/&gt;&#10;  &lt;/Option&gt;&#10;  &lt;data_defined_properties&gt;&#10;   &lt;Option type=&quot;Map&quot;&gt;&#10;    &lt;Option name=&quot;name&quot; type=&quot;QString&quot; value=&quot;&quot;/&gt;&#10;    &lt;Option name=&quot;properties&quot;/&gt;&#10;    &lt;Option name=&quot;type&quot; type=&quot;QString&quot; value=&quot;collection&quot;/&gt;&#10;   &lt;/Option&gt;&#10;  &lt;/data_defined_properties&gt;&#10; &lt;/layer&gt;&#10;&lt;/symbol&gt;"/>\r
              </Option>\r
            </customproperties>\r
          </layer-tree-layer><!--FIM:MUNICIPIO-->\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_municipios_planta" legend_exp="" legend_split_behavior="0" name="LIMITE INTERMUNICIPAL" patch_size="-1,-1" providerKey="ogr" source="./MUNICIPIOS.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer>\r
          <layer-tree-layer checked="Qt::Checked" expanded="1" id="kit_estados_planta" legend_exp="" legend_split_behavior="0" name="LIMITE INTERESTADUAL" patch_size="-1,-1" providerKey="ogr" source="./ESTADOS.geojson">\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </layer-tree-layer>\r
          <custom-order enabled="0">\r
            <!--INI:BT-->\r
            <item>kit_bt_planta</item><!--FIM:BT-->\r
            <!--INI:MT-->\r
            <item>kit_mt_planta</item><!--FIM:MT-->\r
            <!--INI:CONJ-->\r
            <item>kit_conj_planta</item><!--FIM:CONJ-->\r
            <!--INI:POSTES-->\r
            <item>kit_postes_planta</item><!--FIM:POSTES-->\r
            <!--INI:APP-->\r
            <item>kit_app_planta</item><!--FIM:APP-->\r
            <!--INI:AGUA-->\r
            <item>kit_agua_planta</item><!--FIM:AGUA-->\r
            <!--INI:AREA-->\r
            <item>kit_area_0_planta</item><!--FIM:AREA-->\r
            <!--INI:LIMPEZA-->\r
            <item>kit_limpeza_planta</item><!--FIM:LIMPEZA-->\r
            <!--INI:FAIXA-->\r
            <item>kit_faixa_planta</item><!--FIM:FAIXA-->\r
            <!--INI:PODA-->\r
            <item>kit_poda_planta</item><!--FIM:PODA-->\r
            <!--INI:SUPRESSAO-->\r
            <item>kit_supressao_planta</item><!--FIM:SUPRESSAO-->\r
            <!--INI:UC-->\r
            <item>kit_uc_planta</item><!--FIM:UC-->\r
            <!--INI:MUNICIPIO-->\r
            <item>kit_municipio_planta</item><!--FIM:MUNICIPIO-->\r
            <item>kit_municipios_planta</item>\r
            <item>kit_estados_planta</item>\r
          </custom-order>\r
        </layer-tree-group>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item016" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="15,286,mm" positionLock="false" positionOnPage="15,286,mm" referencePoint="0" size="133,0,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000174}" type="65645" uuid="{00000000-0000-0000-0000-000000000174}" visibility="1" zValue="20">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000175}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.3"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="133" y="0"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item015" itemRotation="0" labelText="LEGENDA" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="51.5,282.147,mm" positionLock="false" positionOnPage="51.5,282.147,mm" referencePoint="0" size="60,3.38,mm" templateUuid="{00000000-0000-0000-0000-000000000176}" type="65641" uuid="{00000000-0000-0000-0000-000000000176}" valign="32" visibility="1" zValue="19">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem arrowHeadFillColor="0,0,0,255,rgb:0,0,0,1" arrowHeadOutlineColor="0,0,0,255,rgb:0,0,0,1" arrowHeadWidth="4" background="false" blendMode="0" endMarkerFile="" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item014" itemRotation="0" markerMode="0" opacity="1" outlineWidth="1" outlineWidthM="0.3,mm" position="148,280,mm" positionLock="false" positionOnPage="148,280,mm" referencePoint="0" size="0,126,mm" startMarkerFile="" startMarkerMode="0" templateUuid="{00000000-0000-0000-0000-000000000177}" type="65645" uuid="{00000000-0000-0000-0000-000000000177}" visibility="1" zValue="18">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000178}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="align_dash_pattern" type="QString" value="0"/>\r
              <Option name="capstyle" type="QString" value="flat"/>\r
              <Option name="customdash" type="QString" value="5;2"/>\r
              <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="customdash_unit" type="QString" value="MM"/>\r
              <Option name="dash_pattern_offset" type="QString" value="0"/>\r
              <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
              <Option name="draw_inside_polygon" type="QString" value="0"/>\r
              <Option name="joinstyle" type="QString" value="round"/>\r
              <Option name="line_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="line_style" type="QString" value="solid"/>\r
              <Option name="line_width" type="QString" value="0.35"/>\r
              <Option name="line_width_unit" type="QString" value="MM"/>\r
              <Option name="offset" type="QString" value="0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="ring_filter" type="QString" value="0"/>\r
              <Option name="trim_distance_end" type="QString" value="0"/>\r
              <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
              <Option name="trim_distance_start" type="QString" value="0"/>\r
              <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
              <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
              <Option name="use_custom_dash" type="QString" value="0"/>\r
              <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="0" y="126"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" cornerRadiusMeasure="0,mm" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item013" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="15,280,mm" positionLock="false" positionOnPage="15,280,mm" referencePoint="0" shapeType="1" size="268,126,mm" templateUuid="{00000000-0000-0000-0000-000000000179}" type="65643" uuid="{00000000-0000-0000-0000-000000000179}" visibility="1" zValue="17">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000180}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="0,0,0,0,rgb:0,0,0,0"/>\r
              <Option name="joinstyle" type="QString" value="bevel"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="outline_style" type="QString" value="solid"/>\r
              <Option name="outline_width" type="QString" value="0.35"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="no"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item012" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="271.5,162.4,mm" positionLock="false" positionOnPage="271.5,162.4,mm" referencePoint="0" size="3.5,11.2,mm" templateUuid="{00000000-0000-0000-0000-000000000181}" type="65644" uuid="{00000000-0000-0000-0000-000000000181}" visibility="1" zValue="16">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000182}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="joinstyle" type="QString" value="bevel"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="outline_style" type="QString" value="solid"/>\r
              <Option name="outline_width" type="QString" value="0.28"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="solid"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="3.5" y="0"/>\r
          <node x="0" y="11.2"/>\r
          <node x="3.5" y="8.4"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item011" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="275,162.4,mm" positionLock="false" positionOnPage="275,162.4,mm" referencePoint="0" size="3.5,11.2,mm" templateUuid="{00000000-0000-0000-0000-000000000183}" type="65644" uuid="{00000000-0000-0000-0000-000000000183}" visibility="1" zValue="15">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000184}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
              <Option name="joinstyle" type="QString" value="bevel"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="outline_style" type="QString" value="solid"/>\r
              <Option name="outline_width" type="QString" value="0.28"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="solid"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="3.5" y="11.2"/>\r
          <node x="0" y="8.4"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" drawCanvasItems="true" enableZRange="0" excludeFromExports="0" followPreset="false" followPresetName="" frame="true" frameJoinStyle="miter" groupUuid="" id="mini2" isTemporal="0" itemRotation="0" keepLayerSet="true" labelMargin="0,mm" mapFlags="0" mapRotation="0" opacity="1" outlineWidthM="0.7,mm" position="210,158,mm" positionLock="false" positionOnPage="210,158,mm" referencePoint="0" size="73,113.963,mm" templateUuid="{00000000-0000-0000-0000-000000000185}" type="65639" uuid="{00000000-0000-0000-0000-000000000185}" visibility="1" zValue="14">\r
        <FrameColor alpha="255" blue="17" green="17" red="17"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <Extent xmax="761000" xmin="164000" ymax="9876000" ymin="8944000"/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <LayerSet>\r
          <Layer name="LIMITE INTERESTADUAL" provider="ogr" source="./ESTADOS.geojson">kit_estados_planta</Layer>\r
          <!--INI:MUNICIPIO-->\r
          <Layer name="MUNICÍPIO DE {{MUNICIPIO}}" provider="ogr" source="./MUNICIPIO.geojson">kit_municipio_planta</Layer><!--FIM:MUNICIPIO-->\r
          <Layer name="FOTO DE SATÉLITE, ZOOM MAIOR (Esri World Imagery)" provider="wms" source="type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D%3FblankTile%3Dfalse&amp;zmax=19&amp;zmin=0">kit_foto_zoom_planta</Layer>\r
          <Layer name="FOTO DE SATÉLITE (Esri World Imagery)" provider="wms" source="type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D&amp;zmax=17&amp;zmin=0">kit_foto_planta</Layer>\r
        </LayerSet>\r
        <AtlasMap atlasDriven="0" margin="0.10000000000000001" scalingMode="2"/>\r
        <labelBlockingItems/>\r
        <atlasClippingSettings clippingType="1" enabled="0" forceLabelsInside="0" restrictLayers="0">\r
          <layersToClip/>\r
        </atlasClippingSettings>\r
        <itemClippingSettings clipSource="" clippingType="1" enabled="0" forceLabelsInside="0"/>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item010" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="271.5,44.4,mm" positionLock="false" positionOnPage="271.5,44.4,mm" referencePoint="0" size="3.5,11.2,mm" templateUuid="{00000000-0000-0000-0000-000000000186}" type="65644" uuid="{00000000-0000-0000-0000-000000000186}" visibility="1" zValue="13">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000187}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="joinstyle" type="QString" value="bevel"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="outline_style" type="QString" value="solid"/>\r
              <Option name="outline_width" type="QString" value="0.28"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="solid"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="3.5" y="0"/>\r
          <node x="0" y="11.2"/>\r
          <node x="3.5" y="8.4"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item009" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="275,44.4,mm" positionLock="false" positionOnPage="275,44.4,mm" referencePoint="0" size="3.5,11.2,mm" templateUuid="{00000000-0000-0000-0000-000000000188}" type="65644" uuid="{00000000-0000-0000-0000-000000000188}" visibility="1" zValue="12">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000189}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
              <Option name="joinstyle" type="QString" value="bevel"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="outline_style" type="QString" value="solid"/>\r
              <Option name="outline_width" type="QString" value="0.28"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="solid"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="3.5" y="11.2"/>\r
          <node x="0" y="8.4"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" drawCanvasItems="true" enableZRange="0" excludeFromExports="0" followPreset="false" followPresetName="" frame="true" frameJoinStyle="miter" groupUuid="" id="mini1" isTemporal="0" itemRotation="0" keepLayerSet="true" labelMargin="0,mm" mapFlags="0" mapRotation="0" opacity="1" outlineWidthM="0.7,mm" position="210,40,mm" positionLock="false" positionOnPage="210,40,mm" referencePoint="0" size="73,113,mm" templateUuid="{00000000-0000-0000-0000-000000000190}" type="65639" uuid="{00000000-0000-0000-0000-000000000190}" visibility="1" zValue="11">\r
        <FrameColor alpha="255" blue="17" green="17" red="17"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties" type="Map">\r
                <Option name="dataDefinedMapXMax" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="({{MINI1_X0}} + {{MINI1_X1}}) / 2 + max({{MINI1_X1}} - {{MINI1_X0}}, ({{MINI1_Y1}} - {{MINI1_Y0}}) * 73 / 113) / 2"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
                <Option name="dataDefinedMapXMin" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="({{MINI1_X0}} + {{MINI1_X1}}) / 2 - max({{MINI1_X1}} - {{MINI1_X0}}, ({{MINI1_Y1}} - {{MINI1_Y0}}) * 73 / 113) / 2"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
                <Option name="dataDefinedMapYMax" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="({{MINI1_Y0}} + {{MINI1_Y1}}) / 2 + max({{MINI1_Y1}} - {{MINI1_Y0}}, ({{MINI1_X1}} - {{MINI1_X0}}) * 113 / 73) / 2"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
                <Option name="dataDefinedMapYMin" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="({{MINI1_Y0}} + {{MINI1_Y1}}) / 2 - max({{MINI1_Y1}} - {{MINI1_Y0}}, ({{MINI1_X1}} - {{MINI1_X0}}) * 113 / 73) / 2"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
              </Option>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <Extent xmax="{{MINI1_X1}}" xmin="{{MINI1_X0}}" ymax="{{MINI1_Y1}}" ymin="{{MINI1_Y0}}"/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <LayerSet>\r
          <Layer name="LIMITE INTERESTADUAL" provider="ogr" source="./ESTADOS.geojson">kit_estados_planta</Layer>\r
          <Layer name="LIMITE INTERMUNICIPAL" provider="ogr" source="./MUNICIPIOS.geojson">kit_municipios_planta</Layer>\r
          <!--INI:MUNICIPIO-->\r
          <Layer name="MUNICÍPIO DE {{MUNICIPIO}}" provider="ogr" source="./MUNICIPIO.geojson">kit_municipio_planta</Layer><!--FIM:MUNICIPIO-->\r
          <Layer name="FOTO DE SATÉLITE, ZOOM MAIOR (Esri World Imagery)" provider="wms" source="type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D%3FblankTile%3Dfalse&amp;zmax=19&amp;zmin=0">kit_foto_zoom_planta</Layer>\r
          <Layer name="FOTO DE SATÉLITE (Esri World Imagery)" provider="wms" source="type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D&amp;zmax=17&amp;zmin=0">kit_foto_planta</Layer>\r
        </LayerSet>\r
        <AtlasMap atlasDriven="0" margin="0.10000000000000001" scalingMode="2"/>\r
        <labelBlockingItems/>\r
        <atlasClippingSettings clippingType="1" enabled="0" forceLabelsInside="0" restrictLayers="0">\r
          <layersToClip/>\r
        </atlasClippingSettings>\r
        <itemClippingSettings clipSource="" clippingType="1" enabled="0" forceLabelsInside="0"/>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="2" htmlState="0" id="credito" itemRotation="0" labelText="Imagem: Esri, Maxar, Earthstar Geographics · Limites: IBGE e KMZ de Áreas Protegidas (SGI) · Kit Ambiental · {{MARCA}}" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="17,268.781,mm" positionLock="false" positionOnPage="17,268.781,mm" referencePoint="0" size="186,2.47,mm" templateUuid="{00000000-0000-0000-0000-000000000191}" type="65641" uuid="{00000000-0000-0000-0000-000000000191}" valign="32" visibility="1" zValue="10">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="1.8999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="255,255,255,255,rgb:1,1,1,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" bufferDraw="1" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="0.25" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="escala_texto" itemRotation="0" labelText="ESCALA 1:[% format_number(&quot;escala&quot;,0,'pt') %]" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="149,257.428,mm" positionLock="false" positionOnPage="149,257.428,mm" referencePoint="0" size="50,3.12,mm" templateUuid="{00000000-0000-0000-0000-000000000192}" type="65641" uuid="{00000000-0000-0000-0000-000000000192}" valign="32" visibility="1" zValue="9">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.3999999999999999" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem alignment="0" background="false" blendMode="0" boxContentSpace="0.5" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" height="2.2" id="escala_grafica" itemRotation="0" labelBarSpace="0.6" labelHorizontalPlacement="0" labelVerticalPlacement="0" lineCapStyle="square" lineJoinStyle="miter" mapUuid="{00000000-0000-0000-0000-000000000193}" maxBarWidth="50" method="HorizontalAverage" minBarWidth="30" numMapUnitsPerScaleBarUnit="1" numSegments="2" numSegmentsLeft="0" numSubdivisions="1" numUnitsPerSegment="200" opacity="1" outlineWidth="0.3" outlineWidthM="0.3,mm" position="174,246.5,mm" positionLock="false" positionOnPage="174,246.5,mm" referencePoint="1" segmentMillimeters="20" segmentSizeMode="1" size="52.4136,13.1955,mm" style="Single Box" subdivisionsHeight="1.5" templateUuid="{00000000-0000-0000-0000-000000000194}" type="65646" unitLabel="m" unitType="meters" uuid="{00000000-0000-0000-0000-000000000194}" visibility="1" zValue="8">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
        <strokeColor alpha="255" blue="0" green="0" red="0"/>\r
        <numericFormat id="basic">\r
          <Option type="Map">\r
            <Option name="decimal_separator" type="invalid"/>\r
            <Option name="decimals" type="int" value="6"/>\r
            <Option name="rounding_type" type="int" value="0"/>\r
            <Option name="show_plus" type="bool" value="false"/>\r
            <Option name="show_thousand_separator" type="bool" value="true"/>\r
            <Option name="show_trailing_zeros" type="bool" value="false"/>\r
            <Option name="thousand_separator" type="invalid"/>\r
          </Option>\r
        </numericFormat>\r
        <fillColor alpha="255" blue="0" green="0" red="0"/>\r
        <fillColor2 alpha="255" blue="255" green="255" red="255"/>\r
        <lineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000195}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="square"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="miter"/>\r
                <Option name="line_color" type="QString" value="0,0,0,255,rgb:0,0,0,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.3"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </lineSymbol>\r
        <divisionLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000195}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="square"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="miter"/>\r
                <Option name="line_color" type="QString" value="0,0,0,255,rgb:0,0,0,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.3"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </divisionLineSymbol>\r
        <subdivisionLineSymbol>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000195}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="align_dash_pattern" type="QString" value="0"/>\r
                <Option name="capstyle" type="QString" value="square"/>\r
                <Option name="customdash" type="QString" value="5;2"/>\r
                <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="customdash_unit" type="QString" value="MM"/>\r
                <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                <Option name="joinstyle" type="QString" value="miter"/>\r
                <Option name="line_color" type="QString" value="0,0,0,255,rgb:0,0,0,1"/>\r
                <Option name="line_style" type="QString" value="solid"/>\r
                <Option name="line_width" type="QString" value="0.3"/>\r
                <Option name="line_width_unit" type="QString" value="MM"/>\r
                <Option name="offset" type="QString" value="0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="ring_filter" type="QString" value="0"/>\r
                <Option name="trim_distance_end" type="QString" value="0"/>\r
                <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                <Option name="trim_distance_start" type="QString" value="0"/>\r
                <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                <Option name="use_custom_dash" type="QString" value="0"/>\r
                <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </subdivisionLineSymbol>\r
        <fillSymbol1>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000196}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="0,0,0,255,rgb:0,0,0,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="35,35,35,255,rgb:0.1372549,0.1372549,0.1372549,1"/>\r
                <Option name="outline_style" type="QString" value="no"/>\r
                <Option name="outline_width" type="QString" value="0.26"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </fillSymbol1>\r
        <fillSymbol2>\r
          <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
            <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000197}" locked="0" pass="0">\r
              <Option type="Map">\r
                <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                <Option name="joinstyle" type="QString" value="bevel"/>\r
                <Option name="offset" type="QString" value="0,0"/>\r
                <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                <Option name="offset_unit" type="QString" value="MM"/>\r
                <Option name="outline_color" type="QString" value="35,35,35,255,rgb:0.1372549,0.1372549,0.1372549,1"/>\r
                <Option name="outline_style" type="QString" value="no"/>\r
                <Option name="outline_width" type="QString" value="0.26"/>\r
                <Option name="outline_width_unit" type="QString" value="MM"/>\r
                <Option name="style" type="QString" value="solid"/>\r
              </Option>\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
            </layer>\r
          </symbol>\r
        </fillSymbol2>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" cornerRadiusMeasure="0,mm" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="fundo_escala" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="145,245,mm" positionLock="false" positionOnPage="145,245,mm" referencePoint="0" shapeType="1" size="58,17,mm" templateUuid="{00000000-0000-0000-0000-000000000198}" type="65643" uuid="{00000000-0000-0000-0000-000000000198}" visibility="1" zValue="7">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000199}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="255,255,255,217,rgb:1,1,1,0.8509804"/>\r
              <Option name="joinstyle" type="QString" value="bevel"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="35,35,35,255,rgb:0.1372549,0.1372549,0.1372549,1"/>\r
              <Option name="outline_style" type="QString" value="no"/>\r
              <Option name="outline_width" type="QString" value="0.26"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="solid"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="item005" itemRotation="0" labelText="N" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="23,46.38,mm" positionLock="false" positionOnPage="23,46.38,mm" referencePoint="0" size="6,5.2,mm" templateUuid="{00000000-0000-0000-0000-000000000200}" type="65641" uuid="{00000000-0000-0000-0000-000000000200}" valign="32" visibility="1" zValue="6">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="4" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="75" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="255,255,255,255,rgb:1,1,1,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" bufferDraw="1" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="0.29999999999999999" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item004" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="21,52,mm" positionLock="false" positionOnPage="21,52,mm" referencePoint="0" size="5,16,mm" templateUuid="{00000000-0000-0000-0000-000000000201}" type="65644" uuid="{00000000-0000-0000-0000-000000000201}" visibility="1" zValue="5">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000202}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="joinstyle" type="QString" value="bevel"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="outline_style" type="QString" value="solid"/>\r
              <Option name="outline_width" type="QString" value="0.28"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="solid"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="5" y="0"/>\r
          <node x="0" y="16"/>\r
          <node x="5" y="12"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item003" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="26,52,mm" positionLock="false" positionOnPage="26,52,mm" referencePoint="0" size="5,16,mm" templateUuid="{00000000-0000-0000-0000-000000000203}" type="65644" uuid="{00000000-0000-0000-0000-000000000203}" visibility="1" zValue="4">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000204}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
              <Option name="joinstyle" type="QString" value="bevel"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="outline_style" type="QString" value="solid"/>\r
              <Option name="outline_width" type="QString" value="0.28"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="solid"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
        <nodes>\r
          <node x="0" y="0"/>\r
          <node x="5" y="16"/>\r
          <node x="0" y="12"/>\r
        </nodes>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" drawCanvasItems="true" enableZRange="0" excludeFromExports="0" followPreset="false" followPresetName="" frame="true" frameJoinStyle="miter" groupUuid="" id="mapa" isTemporal="0" itemRotation="0" keepLayerSet="true" labelMargin="0,mm" mapFlags="0" mapRotation="0" opacity="1" outlineWidthM="0.7,mm" position="15,40,mm" positionLock="false" positionOnPage="15,40,mm" referencePoint="0" size="190,232,mm" templateUuid="{00000000-0000-0000-0000-000000000193}" type="65639" uuid="{00000000-0000-0000-0000-000000000193}" visibility="1" zValue="3">\r
        <FrameColor alpha="255" blue="17" green="17" red="17"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties" type="Map">\r
                <Option name="dataDefinedMapXMax" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="x_max(if(is_empty_or_null(@atlas_geometry), geometry(get_feature('kit_folhas_planta','folha',1)), @atlas_geometry))"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
                <Option name="dataDefinedMapXMin" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="x_min(if(is_empty_or_null(@atlas_geometry), geometry(get_feature('kit_folhas_planta','folha',1)), @atlas_geometry))"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
                <Option name="dataDefinedMapYMax" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="y_max(if(is_empty_or_null(@atlas_geometry), geometry(get_feature('kit_folhas_planta','folha',1)), @atlas_geometry))"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
                <Option name="dataDefinedMapYMin" type="Map">\r
                  <Option name="active" type="bool" value="true"/>\r
                  <Option name="expression" type="QString" value="y_min(if(is_empty_or_null(@atlas_geometry), geometry(get_feature('kit_folhas_planta','folha',1)), @atlas_geometry))"/>\r
                  <Option name="type" type="int" value="3"/>\r
                </Option>\r
              </Option>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <Extent xmax="513030" xmin="511130" ymax="9601700" ymin="9599380"/>\r
        <crs>\r
          <spatialrefsys nativeFormat="Wkt">\r
            <wkt>PROJCRS["SIRGAS 2000 / UTM zone 24S",BASEGEOGCRS["SIRGAS 2000",DATUM["Sistema de Referencia Geocentrico para las AmericaS 2000",ELLIPSOID["GRS 1980",6378137,298.257222101,LENGTHUNIT["metre",1]]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],ID["EPSG",4674]],CONVERSION["UTM zone 24S",METHOD["Transverse Mercator",ID["EPSG",9807]],PARAMETER["Latitude of natural origin",0,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8801]],PARAMETER["Longitude of natural origin",-39,ANGLEUNIT["degree",0.0174532925199433],ID["EPSG",8802]],PARAMETER["Scale factor at natural origin",0.9996,SCALEUNIT["unity",1],ID["EPSG",8805]],PARAMETER["False easting",500000,LENGTHUNIT["metre",1],ID["EPSG",8806]],PARAMETER["False northing",10000000,LENGTHUNIT["metre",1],ID["EPSG",8807]]],CS[Cartesian,2],AXIS["(E)",east,ORDER[1],LENGTHUNIT["metre",1]],AXIS["(N)",north,ORDER[2],LENGTHUNIT["metre",1]],USAGE[SCOPE["Engineering survey, topographic mapping."],AREA["Brazil - between 42°W and 36°W, northern and southern hemispheres, onshore and offshore."],BBOX[-26.35,-42,0.74,-36]],ID["EPSG",31984]]</wkt>\r
            <proj4>+proj=utm +zone=24 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs</proj4>\r
            <srsid>2677</srsid>\r
            <srid>31984</srid>\r
            <authid>EPSG:31984</authid>\r
            <description>SIRGAS 2000 / UTM zone 24S</description>\r
            <projectionacronym>utm</projectionacronym>\r
            <ellipsoidacronym>EPSG:7019</ellipsoidacronym>\r
            <geographicflag>false</geographicflag>\r
          </spatialrefsys>\r
        </crs>\r
        <LayerSet>\r
          <Layer name="ETIQUETAS" provider="ogr" source="./ETIQUETAS.geojson">kit_etiquetas_planta</Layer>\r
          <Layer name="FOLHAS" provider="ogr" source="./FOLHAS.geojson">kit_folhas_planta</Layer>\r
          <!--INI:UC-->\r
          <Layer name="UC" provider="ogr" source="./UC.geojson">kit_uc_planta</Layer><!--FIM:UC-->\r
          <!--INI:PODA-->\r
          <Layer name="PODA" provider="ogr" source="./PODA.geojson">kit_poda_planta</Layer><!--FIM:PODA-->\r
          <!--INI:SUPRESSAO-->\r
          <Layer name="SUPRESSÃO" provider="ogr" source="./SUPRESSAO.geojson">kit_supressao_planta</Layer><!--FIM:SUPRESSAO-->\r
          <!--INI:POSTES-->\r
          <Layer name="POSTE NOVO" provider="ogr" source="./POSTES.geojson">kit_postes_planta</Layer><!--FIM:POSTES-->\r
          <!--INI:CONJ-->\r
          <Layer name="TRECHO A CONSTRUIR CONJUGADA" provider="ogr" source="./CONJ.geojson">kit_conj_planta</Layer><!--FIM:CONJ-->\r
          <!--INI:BT-->\r
          <Layer name="TRECHO A CONSTRUIR BT" provider="ogr" source="./BT.geojson">kit_bt_planta</Layer><!--FIM:BT-->\r
          <!--INI:MT-->\r
          <Layer name="TRECHO A CONSTRUIR MT" provider="ogr" source="./MT.geojson">kit_mt_planta</Layer><!--FIM:MT-->\r
          <!--INI:LIMPEZA-->\r
          <Layer name="LIMPEZA DE FAIXA" provider="ogr" source="./LIMPEZA.geojson">kit_limpeza_planta</Layer><!--FIM:LIMPEZA-->\r
          <!--INI:FAIXA-->\r
          <Layer name="REDE EM ÁREA - POLÍGONO" provider="ogr" source="./FAIXA.geojson">kit_faixa_planta</Layer><!--FIM:FAIXA-->\r
          <!--INI:AGUA-->\r
          <Layer name="RIOS / LAGOAS / AÇUDES" provider="ogr" source="./AGUA.geojson">kit_agua_planta</Layer><!--FIM:AGUA-->\r
          <!--INI:APP-->\r
          <Layer name="ÁREA DE PRESERVAÇÃO PERMANENTE (APP)" provider="ogr" source="./APP.geojson">kit_app_planta</Layer><!--FIM:APP-->\r
          <!--INI:AREA-->\r
          <Layer name="{{AREA_NOME}}" provider="ogr" source="./{{AREA_ARQUIVO}}">kit_area_0_planta</Layer><!--FIM:AREA-->\r
          <!--INI:MUNICIPIO-->\r
          <Layer name="MUNICÍPIO DE {{MUNICIPIO}}" provider="ogr" source="./MUNICIPIO.geojson">kit_municipio_planta</Layer><!--FIM:MUNICIPIO-->\r
          <Layer name="LIMITE INTERMUNICIPAL" provider="ogr" source="./MUNICIPIOS.geojson">kit_municipios_planta</Layer>\r
          <Layer name="LIMITE INTERESTADUAL" provider="ogr" source="./ESTADOS.geojson">kit_estados_planta</Layer>\r
          <Layer name="FOTO DE SATÉLITE, ZOOM MAIOR (Esri World Imagery)" provider="wms" source="type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D%3FblankTile%3Dfalse&amp;zmax=19&amp;zmin=0">kit_foto_zoom_planta</Layer>\r
          <Layer name="FOTO DE SATÉLITE (Esri World Imagery)" provider="wms" source="type=xyz&amp;url=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%7Bz%7D/%7By%7D/%7Bx%7D&amp;zmax=17&amp;zmin=0">kit_foto_planta</Layer>\r
        </LayerSet>\r
        <ComposerMapGrid annotationExpression="" annotationFormat="0" annotationPrecision="0" blendMode="0" bottomAnnotationDirection="0" bottomAnnotationDisplay="2" bottomAnnotationPosition="1" bottomFrameDivisions="0" crossLength="3" frameAnnotationDistance="1" frameFillColor1="255,255,255,255,rgb:1,1,1,1" frameFillColor2="0,0,0,255,rgb:0,0,0,1" gridFrameMargin="0" gridFramePenColor="0,0,0,255,rgb:0,0,0,1" gridFramePenThickness="0.29999999999999999" gridFrameSideFlags="15" gridFrameStyle="0" gridFrameWidth="2" gridStyle="0" intervalX="500" intervalY="500" leftAnnotationDirection="1" leftAnnotationDisplay="1" leftAnnotationPosition="1" leftFrameDivisions="0" maximumIntervalWidth="100" minimumIntervalWidth="50" name="GRADE UTM" offsetX="0" offsetY="0" position="3" rightAnnotationDirection="2" rightAnnotationDisplay="1" rightAnnotationPosition="1" rightFrameDivisions="0" rotatedAnnotationsEnabled="0" rotatedAnnotationsLengthMode="0" rotatedAnnotationsMarginToCorner="0" rotatedAnnotationsMinimumAngle="0" rotatedTicksEnabled="0" rotatedTicksLengthMode="0" rotatedTicksMarginToCorner="0" rotatedTicksMinimumAngle="0" show="1" showAnnotation="1" topAnnotationDirection="0" topAnnotationDisplay="2" topAnnotationPosition="1" topFrameDivisions="0" unit="0" uuid="{00000000-0000-0000-0000-000000000205}">\r
          <lineStyle>\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="line">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleLine" enabled="1" id="{00000000-0000-0000-0000-000000000206}" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="align_dash_pattern" type="QString" value="0"/>\r
                  <Option name="capstyle" type="QString" value="round"/>\r
                  <Option name="customdash" type="QString" value="5;2"/>\r
                  <Option name="customdash_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="customdash_unit" type="QString" value="MM"/>\r
                  <Option name="dash_pattern_offset" type="QString" value="0"/>\r
                  <Option name="dash_pattern_offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="dash_pattern_offset_unit" type="QString" value="MM"/>\r
                  <Option name="draw_inside_polygon" type="QString" value="0"/>\r
                  <Option name="joinstyle" type="QString" value="round"/>\r
                  <Option name="line_color" type="QString" value="255,255,255,140,rgb:1,1,1,0.5490196"/>\r
                  <Option name="line_style" type="QString" value="solid"/>\r
                  <Option name="line_width" type="QString" value="0.3"/>\r
                  <Option name="line_width_unit" type="QString" value="MM"/>\r
                  <Option name="offset" type="QString" value="0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="ring_filter" type="QString" value="0"/>\r
                  <Option name="trim_distance_end" type="QString" value="0"/>\r
                  <Option name="trim_distance_end_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="trim_distance_end_unit" type="QString" value="MM"/>\r
                  <Option name="trim_distance_start" type="QString" value="0"/>\r
                  <Option name="trim_distance_start_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="trim_distance_start_unit" type="QString" value="MM"/>\r
                  <Option name="tweak_dash_pattern_on_corners" type="QString" value="0"/>\r
                  <Option name="use_custom_dash" type="QString" value="0"/>\r
                  <Option name="width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </lineStyle>\r
          <markerStyle>\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="marker">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleMarker" enabled="1" id="{00000000-0000-0000-0000-000000000207}" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="angle" type="QString" value="0"/>\r
                  <Option name="cap_style" type="QString" value="square"/>\r
                  <Option name="color" type="QString" value="0,0,0,255,rgb:0,0,0,1"/>\r
                  <Option name="horizontal_anchor_point" type="QString" value="1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="name" type="QString" value="circle"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="35,35,35,255,rgb:0.1372549,0.1372549,0.1372549,1"/>\r
                  <Option name="outline_style" type="QString" value="solid"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="scale_method" type="QString" value="diameter"/>\r
                  <Option name="size" type="QString" value="2"/>\r
                  <Option name="size_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="size_unit" type="QString" value="MM"/>\r
                  <Option name="vertical_anchor_point" type="QString" value="1"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </markerStyle>\r
          <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="2.6000000000000001" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
            <families/>\r
            <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
            <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
            <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
              <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
                <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                  <Option type="Map">\r
                    <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                    <Option name="joinstyle" type="QString" value="bevel"/>\r
                    <Option name="offset" type="QString" value="0,0"/>\r
                    <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="offset_unit" type="QString" value="MM"/>\r
                    <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                    <Option name="outline_style" type="QString" value="no"/>\r
                    <Option name="outline_width" type="QString" value="0"/>\r
                    <Option name="outline_width_unit" type="QString" value="MM"/>\r
                    <Option name="style" type="QString" value="solid"/>\r
                  </Option>\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                </layer>\r
              </symbol>\r
            </background>\r
            <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
            <dd_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dd_properties>\r
          </text-style>\r
          <LayoutObject>\r
            <dataDefinedProperties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties" type="Map">\r
                  <Option name="dataDefinedMapGridIntervalX" type="Map">\r
                    <Option name="active" type="bool" value="true"/>\r
                    <Option name="expression" type="QString" value="coalesce(attribute(@atlas_feature,'grade'), attribute(get_feature('kit_folhas_planta','folha',1),'grade'))"/>\r
                    <Option name="type" type="int" value="3"/>\r
                  </Option>\r
                  <Option name="dataDefinedMapGridIntervalY" type="Map">\r
                    <Option name="active" type="bool" value="true"/>\r
                    <Option name="expression" type="QString" value="coalesce(attribute(@atlas_feature,'grade'), attribute(get_feature('kit_folhas_planta','folha',1),'grade'))"/>\r
                    <Option name="type" type="int" value="3"/>\r
                  </Option>\r
                </Option>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dataDefinedProperties>\r
            <customproperties>\r
              <Option/>\r
            </customproperties>\r
          </LayoutObject>\r
        </ComposerMapGrid>\r
        <AtlasMap atlasDriven="0" margin="0.10000000000000001" scalingMode="2"/>\r
        <labelBlockingItems/>\r
        <atlasClippingSettings clippingType="1" enabled="0" forceLabelsInside="0" restrictLayers="0">\r
          <layersToClip/>\r
        </atlasClippingSettings>\r
        <itemClippingSettings clipSource="" clippingType="1" enabled="0" forceLabelsInside="0"/>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" halign="4" htmlState="0" id="titulo" itemRotation="0" labelText="[% &quot;titulo&quot; %]" marginX="0" marginY="0" opacity="1" outlineWidthM="0.3,mm" position="13.5,24.389,mm" positionLock="false" positionOnPage="13.5,24.389,mm" referencePoint="0" size="270,8.06,mm" templateUuid="{00000000-0000-0000-0000-000000000208}" type="65641" uuid="{00000000-0000-0000-0000-000000000208}" valign="32" visibility="1" zValue="2">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="6.2000000000000002" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="75" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
          <families/>\r
          <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
          <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
          <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
            <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
              <data_defined_properties>\r
                <Option type="Map">\r
                  <Option name="name" type="QString" value=""/>\r
                  <Option name="properties"/>\r
                  <Option name="type" type="QString" value="collection"/>\r
                </Option>\r
              </data_defined_properties>\r
              <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                <Option type="Map">\r
                  <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                  <Option name="joinstyle" type="QString" value="bevel"/>\r
                  <Option name="offset" type="QString" value="0,0"/>\r
                  <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                  <Option name="offset_unit" type="QString" value="MM"/>\r
                  <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                  <Option name="outline_style" type="QString" value="no"/>\r
                  <Option name="outline_width" type="QString" value="0"/>\r
                  <Option name="outline_width_unit" type="QString" value="MM"/>\r
                  <Option name="style" type="QString" value="solid"/>\r
                </Option>\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
              </layer>\r
            </symbol>\r
          </background>\r
          <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
          <dd_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dd_properties>\r
        </text-style>\r
      </LayoutItem>\r
      <LayoutItem background="false" blendMode="0" cornerRadiusMeasure="0,mm" excludeFromExports="0" frame="false" frameJoinStyle="miter" groupUuid="" id="item001" itemRotation="0" opacity="1" outlineWidthM="0.3,mm" position="8,8,mm" positionLock="false" positionOnPage="8,8,mm" referencePoint="0" shapeType="1" size="281,404,mm" templateUuid="{00000000-0000-0000-0000-000000000209}" type="65643" uuid="{00000000-0000-0000-0000-000000000209}" visibility="1" zValue="1">\r
        <FrameColor alpha="255" blue="0" green="0" red="0"/>\r
        <BackgroundColor alpha="255" blue="255" green="255" red="255"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="" type="fill">\r
          <data_defined_properties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </data_defined_properties>\r
          <layer class="SimpleFill" enabled="1" id="{00000000-0000-0000-0000-000000000210}" locked="0" pass="0">\r
            <Option type="Map">\r
              <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="color" type="QString" value="0,0,0,0,rgb:0,0,0,0"/>\r
              <Option name="joinstyle" type="QString" value="bevel"/>\r
              <Option name="offset" type="QString" value="0,0"/>\r
              <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
              <Option name="offset_unit" type="QString" value="MM"/>\r
              <Option name="outline_color" type="QString" value="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1"/>\r
              <Option name="outline_style" type="QString" value="solid"/>\r
              <Option name="outline_width" type="QString" value="0.6"/>\r
              <Option name="outline_width_unit" type="QString" value="MM"/>\r
              <Option name="style" type="QString" value="no"/>\r
            </Option>\r
            <data_defined_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </data_defined_properties>\r
          </layer>\r
        </symbol>\r
      </LayoutItem>\r
      <LayoutMultiFrame backgroundColor="255,255,255,0,rgb:1,1,1,0" cellMargin="1.5" emptyTableMessage="" emptyTableMode="1" featureFilter="&quot;folha&quot; = attribute(@atlas_feature,'folha')" filterFeatures="true" filterToAtlasIntersection="0" gridColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" gridStrokeWidth="0.3" headerHAlignment="0" headerMode="2" horizontalGrid="1" maxFeatures="200" relationId="" resizeMode="0" showEmptyRows="0" showGrid="1" showOnlyVisibleFeatures="0" showUniqueRowsOnly="0" source="0" templateUuid="{00000000-0000-0000-0000-000000000157}" type="65649" useConditionalStyling="0" uuid="{00000000-0000-0000-0000-000000000157}" vectorLayer="kit_quadro_planta" vectorLayerName="QUADRO" vectorLayerProvider="ogr" vectorLayerSource="./QUADRO.geojson" verticalGrid="1" wrapBehavior="1" wrapString="">\r
        <childFrame templateUuid="{00000000-0000-0000-0000-000000000158}" uuid="{00000000-0000-0000-0000-000000000158}"/>\r
        <LayoutObject>\r
          <dataDefinedProperties>\r
            <Option type="Map">\r
              <Option name="name" type="QString" value=""/>\r
              <Option name="properties"/>\r
              <Option name="type" type="QString" value="collection"/>\r
            </Option>\r
          </dataDefinedProperties>\r
          <customproperties>\r
            <Option/>\r
          </customproperties>\r
        </LayoutObject>\r
        <headerTextFormat>\r
          <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="MS Shell Dlg 2" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="10" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="Point" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="0,0,0,255,rgb:0,0,0,1" textOpacity="1" textOrientation="horizontal">\r
            <families/>\r
            <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
            <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
            <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
              <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
                <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                  <Option type="Map">\r
                    <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                    <Option name="joinstyle" type="QString" value="bevel"/>\r
                    <Option name="offset" type="QString" value="0,0"/>\r
                    <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="offset_unit" type="QString" value="MM"/>\r
                    <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                    <Option name="outline_style" type="QString" value="no"/>\r
                    <Option name="outline_width" type="QString" value="0"/>\r
                    <Option name="outline_width_unit" type="QString" value="MM"/>\r
                    <Option name="style" type="QString" value="solid"/>\r
                  </Option>\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                </layer>\r
              </symbol>\r
            </background>\r
            <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
            <dd_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dd_properties>\r
          </text-style>\r
        </headerTextFormat>\r
        <contentTextFormat>\r
          <text-style allowHtml="0" blendMode="0" capitalization="0" fontFamily="Arial" fontItalic="0" fontKerning="1" fontLetterSpacing="0" fontSize="{{FONTE_QUADRO}}" fontSizeMapUnitScale="3x:0,0,0,0,0,0" fontSizeUnit="MM" fontStrikeout="0" fontUnderline="0" fontWeight="50" fontWordSpacing="0" forcedBold="0" forcedItalic="0" multilineHeight="1" multilineHeightUnit="Percentage" namedStyle="" previewBkgrdColor="255,255,255,255,rgb:1,1,1,1" tabStopDistance="6" tabStopDistanceMapUnitScale="3x:0,0,0,0,0,0" tabStopDistanceUnit="Percentage" textColor="17,17,17,255,rgb:0.0666667,0.0666667,0.0666667,1" textOpacity="1" textOrientation="horizontal">\r
            <families/>\r
            <text-buffer bufferBlendMode="0" bufferColor="255,255,255,255,rgb:1,1,1,1" bufferDraw="0" bufferJoinStyle="128" bufferNoFill="1" bufferOpacity="1" bufferSize="1" bufferSizeMapUnitScale="3x:0,0,0,0,0,0" bufferSizeUnits="MM"/>\r
            <text-mask maskEnabled="0" maskJoinStyle="128" maskOpacity="1" maskSize="1.5" maskSize2="1.5" maskSizeMapUnitScale="3x:0,0,0,0,0,0" maskSizeUnits="MM" maskType="0" maskedSymbolLayers=""/>\r
            <background shapeBlendMode="0" shapeBorderColor="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1" shapeBorderWidth="0" shapeBorderWidthMapUnitScale="3x:0,0,0,0,0,0" shapeBorderWidthUnit="MM" shapeDraw="0" shapeFillColor="255,255,255,255,rgb:1,1,1,1" shapeJoinStyle="64" shapeOffsetMapUnitScale="3x:0,0,0,0,0,0" shapeOffsetUnit="MM" shapeOffsetX="0" shapeOffsetY="0" shapeOpacity="1" shapeRadiiMapUnitScale="3x:0,0,0,0,0,0" shapeRadiiUnit="MM" shapeRadiiX="0" shapeRadiiY="0" shapeRotation="0" shapeRotationType="0" shapeSVGFile="" shapeSizeMapUnitScale="3x:0,0,0,0,0,0" shapeSizeType="0" shapeSizeUnit="MM" shapeSizeX="0" shapeSizeY="0" shapeType="0">\r
              <symbol alpha="1" clip_to_extent="1" force_rhr="0" frame_rate="10" is_animated="0" name="fillSymbol" type="fill">\r
                <data_defined_properties>\r
                  <Option type="Map">\r
                    <Option name="name" type="QString" value=""/>\r
                    <Option name="properties"/>\r
                    <Option name="type" type="QString" value="collection"/>\r
                  </Option>\r
                </data_defined_properties>\r
                <layer class="SimpleFill" enabled="1" id="" locked="0" pass="0">\r
                  <Option type="Map">\r
                    <Option name="border_width_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="color" type="QString" value="255,255,255,255,rgb:1,1,1,1"/>\r
                    <Option name="joinstyle" type="QString" value="bevel"/>\r
                    <Option name="offset" type="QString" value="0,0"/>\r
                    <Option name="offset_map_unit_scale" type="QString" value="3x:0,0,0,0,0,0"/>\r
                    <Option name="offset_unit" type="QString" value="MM"/>\r
                    <Option name="outline_color" type="QString" value="128,128,128,255,rgb:0.5019608,0.5019608,0.5019608,1"/>\r
                    <Option name="outline_style" type="QString" value="no"/>\r
                    <Option name="outline_width" type="QString" value="0"/>\r
                    <Option name="outline_width_unit" type="QString" value="MM"/>\r
                    <Option name="style" type="QString" value="solid"/>\r
                  </Option>\r
                  <data_defined_properties>\r
                    <Option type="Map">\r
                      <Option name="name" type="QString" value=""/>\r
                      <Option name="properties"/>\r
                      <Option name="type" type="QString" value="collection"/>\r
                    </Option>\r
                  </data_defined_properties>\r
                </layer>\r
              </symbol>\r
            </background>\r
            <shadow shadowBlendMode="6" shadowColor="0,0,0,255,rgb:0,0,0,1" shadowDraw="0" shadowOffsetAngle="135" shadowOffsetDist="1" shadowOffsetGlobal="1" shadowOffsetMapUnitScale="3x:0,0,0,0,0,0" shadowOffsetUnit="MM" shadowOpacity="0.69999999999999996" shadowRadius="1.5" shadowRadiusAlphaOnly="0" shadowRadiusMapUnitScale="3x:0,0,0,0,0,0" shadowRadiusUnit="MM" shadowScale="100" shadowUnder="0"/>\r
            <dd_properties>\r
              <Option type="Map">\r
                <Option name="name" type="QString" value=""/>\r
                <Option name="properties"/>\r
                <Option name="type" type="QString" value="collection"/>\r
              </Option>\r
            </dd_properties>\r
          </text-style>\r
        </contentTextFormat>\r
        <displayColumns>\r
          <column attribute="texto" hAlignment="1" heading="" sortByRank="0" sortOrder="0" vAlignment="128" width="94.55">\r
            <backgroundColor alpha="0" blue="0" green="0" red="0"/>\r
          </column>\r
          <column attribute="medida" hAlignment="1" heading="" sortByRank="0" sortOrder="0" vAlignment="128" width="31.55">\r
            <backgroundColor alpha="0" blue="0" green="0" red="0"/>\r
          </column>\r
        </displayColumns>\r
        <sortColumns>\r
          <column attribute="ordem" hAlignment="1" heading="" sortByRank="0" sortOrder="0" vAlignment="128" width="0">\r
            <backgroundColor alpha="0" blue="0" green="0" red="0"/>\r
          </column>\r
        </sortColumns>\r
        <cellStyles>\r
          <oddColumns cellBackgroundColor="255,255,255,255,rgb:1,1,1,1" enabled="0"/>\r
          <evenColumns cellBackgroundColor="255,255,255,255,rgb:1,1,1,1" enabled="0"/>\r
          <oddRows cellBackgroundColor="255,255,255,255,rgb:1,1,1,1" enabled="0"/>\r
          <evenRows cellBackgroundColor="255,255,255,255,rgb:1,1,1,1" enabled="0"/>\r
          <firstColumn cellBackgroundColor="255,255,255,255,rgb:1,1,1,1" enabled="0"/>\r
          <lastColumn cellBackgroundColor="255,255,255,255,rgb:1,1,1,1" enabled="0"/>\r
          <headerRow cellBackgroundColor="255,255,255,255,rgb:1,1,1,1" enabled="0"/>\r
          <firstRow cellBackgroundColor="255,255,255,255,rgb:1,1,1,1" enabled="0"/>\r
          <lastRow cellBackgroundColor="255,255,255,255,rgb:1,1,1,1" enabled="0"/>\r
        </cellStyles>\r
      </LayoutMultiFrame>\r
      <customproperties>\r
        <Option type="Map">\r
          <Option name="atlasRasterFormat" type="QString" value="png"/>\r
          <Option name="exportWorldFile" type="bool" value="false"/>\r
          <Option name="forceVector" type="bool" value="false"/>\r
          <Option name="imageCropToContents" type="bool" value="false"/>\r
          <Option name="pdfAppendGeoreference" type="bool" value="true"/>\r
          <Option name="pdfDisableRasterTiles" type="bool" value="false"/>\r
          <Option name="pdfIncludeMetadata" type="bool" value="true"/>\r
          <Option name="pdfSimplify" type="bool" value="true"/>\r
          <Option name="pdfTextFormat" type="int" value="1"/>\r
          <Option name="rasterize" type="bool" value="false"/>\r
          <Option name="singleFile" type="bool" value="true"/>\r
        </Option>\r
      </customproperties>\r
      <Atlas coverageLayer="kit_folhas_planta" coverageLayerName="FOLHAS" coverageLayerProvider="ogr" coverageLayerSource="./FOLHAS.geojson" enabled="1" filenamePattern="&quot;arquivo&quot;" filterFeatures="0" hideCoverage="0" pageNameExpression="&quot;folha&quot;" sortAscending="1" sortFeatures="1" sortKey="&quot;folha&quot;"/>\r
    </Layout>\r
  </Layouts>\r
  <mapViewDocks3D/>\r
  <Bookmarks/>\r
  <Sensors/>\r
  <ProjectViewSettings UseProjectScales="0" rotation="0">\r
    <Scales/>\r
  </ProjectViewSettings>\r
  <ProjectStyleSettings DefaultSymbolOpacity="1" RandomizeDefaultSymbolColor="1" colorModel="Rgb" iccProfileId="attachment:///">\r
    <databases/>\r
  </ProjectStyleSettings>\r
  <ProjectTimeSettings cumulativeTemporalRange="0" frameRate="1" timeStep="1" timeStepUnit="h" totalMovieFrames="100"/>\r
  <ElevationProperties FilterInvertSlider="0">\r
    <terrainProvider type="flat">\r
      <TerrainProvider offset="0" scale="1"/>\r
    </terrainProvider>\r
  </ElevationProperties>\r
  <ProjectDisplaySettings CoordinateAxisOrder="Default" CoordinateType="MapCrs">\r
    <BearingFormat id="bearing">\r
      <Option type="Map">\r
        <Option name="decimal_separator" type="invalid"/>\r
        <Option name="decimals" type="int" value="6"/>\r
        <Option name="direction_format" type="int" value="0"/>\r
        <Option name="rounding_type" type="int" value="0"/>\r
        <Option name="show_plus" type="bool" value="false"/>\r
        <Option name="show_thousand_separator" type="bool" value="true"/>\r
        <Option name="show_trailing_zeros" type="bool" value="false"/>\r
        <Option name="thousand_separator" type="invalid"/>\r
      </Option>\r
    </BearingFormat>\r
    <GeographicCoordinateFormat id="geographiccoordinate">\r
      <Option type="Map">\r
        <Option name="angle_format" type="QString" value="DecimalDegrees"/>\r
        <Option name="decimal_separator" type="invalid"/>\r
        <Option name="decimals" type="int" value="6"/>\r
        <Option name="rounding_type" type="int" value="0"/>\r
        <Option name="show_leading_degree_zeros" type="bool" value="false"/>\r
        <Option name="show_leading_zeros" type="bool" value="false"/>\r
        <Option name="show_plus" type="bool" value="false"/>\r
        <Option name="show_suffix" type="bool" value="false"/>\r
        <Option name="show_thousand_separator" type="bool" value="true"/>\r
        <Option name="show_trailing_zeros" type="bool" value="false"/>\r
        <Option name="thousand_separator" type="invalid"/>\r
      </Option>\r
    </GeographicCoordinateFormat>\r
    <CoordinateCustomCrs>\r
      <spatialrefsys nativeFormat="Wkt">\r
        <wkt>GEOGCRS["WGS 84",ENSEMBLE["World Geodetic System 1984 ensemble",MEMBER["World Geodetic System 1984 (Transit)"],MEMBER["World Geodetic System 1984 (G730)"],MEMBER["World Geodetic System 1984 (G873)"],MEMBER["World Geodetic System 1984 (G1150)"],MEMBER["World Geodetic System 1984 (G1674)"],MEMBER["World Geodetic System 1984 (G1762)"],MEMBER["World Geodetic System 1984 (G2139)"],MEMBER["World Geodetic System 1984 (G2296)"],ELLIPSOID["WGS 84",6378137,298.257223563,LENGTHUNIT["metre",1]],ENSEMBLEACCURACY[2.0]],PRIMEM["Greenwich",0,ANGLEUNIT["degree",0.0174532925199433]],CS[ellipsoidal,2],AXIS["geodetic latitude (Lat)",north,ORDER[1],ANGLEUNIT["degree",0.0174532925199433]],AXIS["geodetic longitude (Lon)",east,ORDER[2],ANGLEUNIT["degree",0.0174532925199433]],USAGE[SCOPE["Horizontal component of 3D system."],AREA["World."],BBOX[-90,-180,90,180]],ID["EPSG",4326]]</wkt>\r
        <proj4>+proj=longlat +datum=WGS84 +no_defs</proj4>\r
        <srsid>3452</srsid>\r
        <srid>4326</srid>\r
        <authid>EPSG:4326</authid>\r
        <description>WGS 84</description>\r
        <projectionacronym>longlat</projectionacronym>\r
        <ellipsoidacronym>EPSG:7030</ellipsoidacronym>\r
        <geographicflag>true</geographicflag>\r
      </spatialrefsys>\r
    </CoordinateCustomCrs>\r
  </ProjectDisplaySettings>\r
  <ProjectGpsSettings autoAddTrackVertices="0" autoCommitFeatures="0" destinationFollowsActiveLayer="1" destinationLayer="">\r
    <timeStampFields/>\r
  </ProjectGpsSettings>\r
</qgis>\r
`;export{e as default};