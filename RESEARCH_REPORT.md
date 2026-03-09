# PMAV Application Research Report

## Executive Summary

This report presents comprehensive research on Queensland's Property Map of Assessable Vegetation (PMAV) system, available APIs, satellite imagery sources, and recent legislative changes causing concern among landholders. The research supports the development of a web-based PMAV lookup and visualization application.

---

## 1. Understanding PMAV

### What is PMAV?

A **Property Map of Assessable Vegetation (PMAV)** is a property-scale map that shows the boundaries of vegetation categories on a property. Created under sections 20B to 20G of the Vegetation Management Act 1999, once certified by the Queensland Government, a PMAV supersedes the regulated vegetation management map for that specific property.

### Vegetation Categories

| Category | Description |
|----------|-------------|
| **Category A** | Vegetation offsets, compliance notices, and vegetation declarations |
| **Category B** | Remnant vegetation (protected) |
| **Category C** | High-value regrowth vegetation |
| **Category R** | Reef-regrowth watercourse vegetation |
| **Category X** | Exempt clearing work on Freehold/Indigenous/Leasehold land |

### Purpose
- Allow landholders to confirm current vegetation mappings
- Modify regional ecosystem category areas
- Correct obvious mapping errors
- Enable clearing of regrowth in Category X areas without further approval
- Provide legal certainty for property owners

---

## 2. New Rules Causing Concern (2024-2025)

### Federal EPBC Act Changes

Major reforms to the Environment Protection and Biodiversity Conservation Act (EPBC Act) passed the Senate in November 2025:

1. **High-risk farm land clearing** brought under federal EPBC Act for the first time
2. **Federal legislation overrides state laws** - reclassification of ongoing clearing permits
3. **Removal of exemptions** for high-risk land clearing
4. **15+ year old regrowth** now potentially protected under federal law
5. **No lawful continuation exemption** for certain land uses

### Key Concerns

> "The state vegetation management framework is the nut that is already in place and the locknut of the federal legislation sits over the top. And the risk to landholders is that they may very well comply with state-based legislation, but they may not comply with the detail that we are not aware of yet in the federal-based legislation."

- **Brigalow communities** and **Great Barrier Reef catchment** areas at particular risk
- Federal fines perceived as "incredibly steep"
- Uncertainty about which properties are affected
- Double-layer of compliance requirements

### Industry Response

AgForce recommends landholders:
- Check PMAV status **at least annually**
- Obtain a certified PMAV immediately if they don't have one
- Secure property rights before potential future changes

---

## 3. Available APIs and Data Sources

### Primary API: Queensland Vegetation Management MapServer

**Base URL:** `https://spatial-gis.information.qld.gov.au/arcgis/rest/services/Biota/VegetationManagement/MapServer`

#### PMAV Layers

| Layer Name | Layer ID | Description |
|------------|----------|-------------|
| PMAV - all | 146 | All PMAV data combined |
| PMAV category A | 141 | Offsets, compliance, VDecs |
| PMAV category B | 142 | Remnant vegetation |
| PMAV category C | 143 | High-value regrowth |
| PMAV category R | 144 | Reef-regrowth watercourse |
| PMAV category X | 145 | Exempt clearing areas |

#### RVM (Regulated Vegetation Management) Layers

| Layer Name | Layer ID |
|------------|----------|
| RVM - all | 109 |
| RVM category A | 102 |
| RVM category B | 103 |
| RVM category C | 104 |
| RVM category R | 105 |
| RVM category X | 106 |
| RVM water | 107 |

#### PMAV Data Fields

| Field | Type | Description |
|-------|------|-------------|
| pmav_no | String(15) | PMAV identification number |
| pmav_stat | String(15) | Current status (Current/Historical) |
| lotplan | String(15) | Lot and plan designation |
| prev_pmav | String(60) | Historical PMAV reference |
| pmav_cat | String(5) | Classification category (A/B/C/R/X) |
| objectid | Integer | System identifier |

#### Query Endpoints

```
# Query PMAV by lot/plan
https://spatial-gis.information.qld.gov.au/arcgis/rest/services/Biota/VegetationManagement/MapServer/146/query?where=lotplan='123RP456789'&outFields=*&f=geojson

# Query PMAV by geometry (bounding box)
https://spatial-gis.information.qld.gov.au/arcgis/rest/services/Biota/VegetationManagement/MapServer/146/query?geometry={bbox}&geometryType=esriGeometryEnvelope&spatialRel=esriSpatialRelIntersects&outFields=*&f=geojson
```

**Supported Formats:** JSON, GeoJSON, PBF
**Max Records:** 2,000 per query
**Spatial Reference:** EPSG:3857 (Web Mercator)

### Basemap Services

#### Queensland Topographic Basemap
```
Tile URL: https://gisservices.information.qld.gov.au/arcgis/rest/services/Basemaps/QldMap_Topo/MapServer/tile/{z}/{y}/{x}
```

#### Latest State Program Imagery (Aerial/Satellite)
```
WMTS Capabilities: https://spatial-img.information.qld.gov.au/arcgis/rest/services/Basemaps/LatestStateProgram_AllUsers/ImageServer/WMTS/1.0.0/WMTSCapabilities.xml

Tile URL: https://spatial-img.information.qld.gov.au/arcgis/rest/services/Basemaps/LatestStateProgram_AllUsers/ImageServer/tile/{z}/{y}/{x}
```

**Note:** Aerial imagery 3+ years old is made publicly available under SISP (Spatial Imagery Subscription Plan).

### Additional Data Sources

#### Digital Earth Australia (DEA)
- Free satellite imagery dating back to 1988
- 10m resolution Sentinel-2 data
- 30m resolution Landsat data
- WMS/WMTS/WCS access

```
DEA WMS: https://ows.dea.ga.gov.au/
```

#### Queensland Open Data Portal
- Dataset: Vegetation Management Act series
- URL: https://www.data.qld.gov.au/dataset/vegetation-management-act-series
- Formats: SHP, TAB, FGDB, KMZ, GPKG
- License: Creative Commons Attribution 4.0

---

## 4. Technical Architecture Recommendations

### Recommended Stack (Replit-Compatible)

```
Frontend:
- React or vanilla JavaScript
- Leaflet.js or OpenLayers for mapping
- Tailwind CSS for styling

Backend:
- Node.js with Express
- CORS proxy for ArcGIS API calls

Data:
- Direct API calls to QLD Government services
- Client-side caching for performance
```

### Key Features to Implement

1. **Property Search**
   - Search by lot/plan number
   - Search by address (geocoding)
   - Search by clicking on map

2. **Map Visualization**
   - Queensland satellite/aerial imagery basemap
   - PMAV polygon overlay with category coloring
   - RVM layer toggle
   - Legend showing category meanings

3. **Property Reports**
   - Display PMAV status
   - Show vegetation categories
   - Display area statistics
   - Export to PDF

4. **Comparison Tools**
   - Compare PMAV vs RVM mapping
   - Highlight discrepancies
   - Historical timeline view

### API Integration Flow

```
1. User enters lot/plan or clicks map
2. App queries PMAV layer (146) with lot/plan filter
3. If found, retrieve and display PMAV polygons
4. Query RVM layer (109) for same area
5. Overlay both on satellite imagery
6. Display property statistics and category breakdown
```

---

## 5. Market Opportunity

### Target Users

1. **Primary:** Farmers and rural landholders concerned about vegetation compliance
2. **Secondary:** Real estate agents dealing with rural properties
3. **Tertiary:** Agricultural consultants and land valuers

### Value Proposition

| Current Pain Points | Our Solution |
|---------------------|--------------|
| Complex government portals | Simple, intuitive interface |
| Slow property report process | Instant visualization |
| Confusion about new rules | Clear explanations and alerts |
| Uncertainty about property status | Immediate PMAV/RVM comparison |

### Competitive Advantage

- **Speed:** Instant results vs waiting for government PDF reports
- **Clarity:** Visual overlays on satellite imagery
- **Intelligence:** Highlight discrepancies and potential issues
- **Mobile-friendly:** Access in the field

---

## 6. Sources

- [Map Correction - Queensland Government](https://www.qld.gov.au/environment/land/management/vegetation/maps/map-correction)
- [Vegetation Management Act series - Open Data Portal](https://www.data.qld.gov.au/dataset/vegetation-management-act-series)
- [ArcGIS Vegetation Management MapServer](https://spatial-gis.information.qld.gov.au/arcgis/rest/services/Biota/VegetationManagement/MapServer)
- [Queensland Basemap Web Services](https://www.data.qld.gov.au/dataset/queensland-basemap-web-services)
- [Digital Earth Australia](https://www.dea.ga.gov.au/)
- [AgForce PMAV Advice](https://www.queenslandcountrylife.com.au/story/9064239/agforce-advises-annual-pmav-check-amid-map-updates/)
- [New Environmental Laws Impact](https://www.queenslandcountrylife.com.au/story/9123661/new-environmental-laws-put-queensland-producers-on-edge/)
- [Federal EPBC Changes](https://www.beefcentral.com/news/how-will-changes-to-environmental-laws-impact-producers/)
