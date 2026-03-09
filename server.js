const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for API requests
app.use(cors());
app.use(express.json());

// Serve static files from public directory
app.use(express.static('public'));

// Utility function to sanitize lot/plan input (prevent SQL injection in ArcGIS queries)
function sanitizeLotplan(input) {
  if (!input) return null;
  // Remove any characters that aren't alphanumeric
  return input.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
}

// Utility function with retry logic for API calls
async function fetchWithRetry(url, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'PMAV-Viewer/1.0'
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

// PMAV Layer endpoint (Layer 146 - all PMAV categories combined)
app.get('/api/pmav/query', async (req, res) => {
  try {
    const { lotplan, geometry, geometryType, bbox } = req.query;

    let whereClause = '1=1';
    let cleanLotplan = null;

    if (lotplan) {
      cleanLotplan = sanitizeLotplan(lotplan);
      if (!cleanLotplan || cleanLotplan.length < 4) {
        return res.status(400).json({ error: 'Invalid lot/plan format. Expected format: 10SP234567' });
      }
      whereClause = `lotplan='${cleanLotplan}'`;
    }

    let url = `https://spatial-gis.information.qld.gov.au/arcgis/rest/services/Biota/VegetationManagement/MapServer/146/query?where=${encodeURIComponent(whereClause)}&outFields=*&returnGeometry=true&f=geojson&outSR=4326`;

    if (bbox) {
      url += `&geometry=${encodeURIComponent(bbox)}&geometryType=esriGeometryEnvelope&spatialRel=esriSpatialRelIntersects&inSR=4326`;
    } else if (geometry && geometryType) {
      url += `&geometry=${encodeURIComponent(geometry)}&geometryType=${geometryType}&spatialRel=esriSpatialRelIntersects&inSR=4326`;
    }

    const data = await fetchWithRetry(url);
    res.json(data);
  } catch (error) {
    console.error('PMAV query error:', error);
    res.status(500).json({ error: 'Failed to query PMAV data. Queensland government service may be temporarily unavailable.' });
  }
});

// RVM Layer endpoint (Layer 109 - Regulated Vegetation Management all categories)
app.get('/api/rvm/query', async (req, res) => {
  try {
    const { lotplan, geometry, geometryType, bbox } = req.query;

    let whereClause = '1=1';
    let cleanLotplan = null;

    if (lotplan) {
      cleanLotplan = sanitizeLotplan(lotplan);
      if (!cleanLotplan || cleanLotplan.length < 4) {
        return res.status(400).json({ error: 'Invalid lot/plan format' });
      }
      whereClause = `lotplan='${cleanLotplan}'`;
    }

    let url = `https://spatial-gis.information.qld.gov.au/arcgis/rest/services/Biota/VegetationManagement/MapServer/109/query?where=${encodeURIComponent(whereClause)}&outFields=*&returnGeometry=true&f=geojson&outSR=4326`;

    if (bbox) {
      url += `&geometry=${encodeURIComponent(bbox)}&geometryType=esriGeometryEnvelope&spatialRel=esriSpatialRelIntersects&inSR=4326`;
    } else if (geometry && geometryType) {
      url += `&geometry=${encodeURIComponent(geometry)}&geometryType=${geometryType}&spatialRel=esriSpatialRelIntersects&inSR=4326`;
    }

    const data = await fetchWithRetry(url);
    res.json(data);
  } catch (error) {
    console.error('RVM query error:', error);
    res.status(500).json({ error: 'Failed to query RVM data. Queensland government service may be temporarily unavailable.' });
  }
});

// Query individual PMAV category layers for detailed breakdown
app.get('/api/pmav/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { lotplan, bbox } = req.query;

    // Map category letters to layer IDs
    const categoryLayers = {
      'A': 141, // PMAV category A
      'B': 142, // PMAV category B
      'C': 143, // PMAV category C
      'R': 144, // PMAV category R
      'X': 145  // PMAV category X
    };

    const layerId = categoryLayers[category.toUpperCase()];
    if (!layerId) {
      return res.status(400).json({ error: 'Invalid category. Use A, B, C, R, or X.' });
    }

    let whereClause = '1=1';
    if (lotplan) {
      const cleanLotplan = sanitizeLotplan(lotplan);
      if (!cleanLotplan) {
        return res.status(400).json({ error: 'Invalid lot/plan format' });
      }
      whereClause = `lotplan='${cleanLotplan}'`;
    }

    let url = `https://spatial-gis.information.qld.gov.au/arcgis/rest/services/Biota/VegetationManagement/MapServer/${layerId}/query?where=${encodeURIComponent(whereClause)}&outFields=*&returnGeometry=true&f=geojson&outSR=4326`;

    if (bbox) {
      url += `&geometry=${encodeURIComponent(bbox)}&geometryType=esriGeometryEnvelope&spatialRel=esriSpatialRelIntersects&inSR=4326`;
    }

    const data = await fetchWithRetry(url);
    res.json(data);
  } catch (error) {
    console.error('PMAV category query error:', error);
    res.status(500).json({ error: 'Failed to query PMAV category data' });
  }
});

// Geocoding proxy (using OpenStreetMap Nominatim - free, no auth required)
app.get('/api/geocode', async (req, res) => {
  try {
    const { address } = req.query;

    if (!address || address.trim().length < 3) {
      return res.status(400).json({ error: 'Please enter at least 3 characters for address search' });
    }

    // Append Queensland, Australia to improve result relevance
    const searchQuery = address.includes('Queensland') || address.includes('QLD')
      ? address
      : `${address}, Queensland, Australia`;

    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=5&countrycodes=au&addressdetails=1`;

    const response = await fetch(url, {
      headers: { 'User-Agent': 'PMAV-Viewer/1.0 (Queensland vegetation mapping tool)' }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const results = await response.json();

    // Transform Nominatim results to match the format the frontend expects
    const candidates = results.map(r => ({
      address: r.display_name,
      location: { x: parseFloat(r.lon), y: parseFloat(r.lat) },
      score: parseFloat(r.importance) * 100,
      attributes: {
        Match_addr: r.display_name,
        Addr_type: r.type,
        City: r.address?.city || r.address?.town || r.address?.suburb || '',
        Region: r.address?.state || 'Queensland'
      }
    }));

    res.json({ candidates });
  } catch (error) {
    console.error('Geocode error:', error);
    res.status(500).json({ error: 'Failed to geocode address. Please try again.' });
  }
});

// Reverse geocoding - get lot/plan from coordinates
app.get('/api/reverse-geocode', async (req, res) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    // Use Queensland cadastral service (Layer 4 - Cadastral parcels) to find lot/plan at coordinates
    const url = `https://spatial-gis.information.qld.gov.au/arcgis/rest/services/PlanningCadastre/LandParcelPropertyFramework/MapServer/4/query?geometry=${lng},${lat}&geometryType=esriGeometryPoint&spatialRel=esriSpatialRelIntersects&outFields=lot,plan,lotplan,locality,shire_name&f=json&inSR=4326`;

    const data = await fetchWithRetry(url);
    res.json(data);
  } catch (error) {
    console.error('Reverse geocode error:', error);
    res.status(500).json({ error: 'Failed to identify property at this location' });
  }
});

// Health check endpoint with service status
app.get('/api/health', async (req, res) => {
  const status = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    services: {
      pmav: 'unknown',
      geocoding: 'unknown'
    }
  };

  try {
    // Quick check of PMAV service
    const pmavCheck = await fetch('https://spatial-gis.information.qld.gov.au/arcgis/rest/services/Biota/VegetationManagement/MapServer?f=json', {
      signal: AbortSignal.timeout(5000)
    });
    status.services.pmav = pmavCheck.ok ? 'healthy' : 'degraded';
  } catch {
    status.services.pmav = 'unavailable';
  }

  try {
    // Quick check of geocoding service
    const geocodeCheck = await fetch('https://spatial-gis.information.qld.gov.au/arcgis/rest/services/Locators/ALLQLDLOCS/GeocodeServer?f=json', {
      signal: AbortSignal.timeout(5000)
    });
    status.services.geocoding = geocodeCheck.ok ? 'healthy' : 'degraded';
  } catch {
    status.services.geocoding = 'unavailable';
  }

  // Set overall status based on individual services
  if (status.services.pmav === 'unavailable' && status.services.geocoding === 'unavailable') {
    status.status = 'degraded';
  }

  res.json(status);
});

// API documentation endpoint
app.get('/api', (req, res) => {
  res.json({
    name: 'PMAV Viewer API',
    version: '1.0.0',
    endpoints: {
      '/api/pmav/query': {
        method: 'GET',
        description: 'Query PMAV data',
        params: {
          lotplan: 'Lot/Plan number (e.g., 10SP234567)',
          bbox: 'Bounding box for spatial query',
          geometry: 'Point geometry for click query',
          geometryType: 'Type of geometry (esriGeometryPoint, etc.)'
        }
      },
      '/api/rvm/query': {
        method: 'GET',
        description: 'Query RVM (Regulated Vegetation Management) data',
        params: {
          lotplan: 'Lot/Plan number',
          bbox: 'Bounding box for spatial query'
        }
      },
      '/api/pmav/category/:category': {
        method: 'GET',
        description: 'Query specific PMAV category (A, B, C, R, or X)',
        params: {
          lotplan: 'Lot/Plan number',
          bbox: 'Bounding box for spatial query'
        }
      },
      '/api/geocode': {
        method: 'GET',
        description: 'Geocode a Queensland address',
        params: {
          address: 'Address string to geocode'
        }
      },
      '/api/reverse-geocode': {
        method: 'GET',
        description: 'Get lot/plan from coordinates',
        params: {
          lat: 'Latitude',
          lng: 'Longitude'
        }
      },
      '/api/health': {
        method: 'GET',
        description: 'Check API and upstream service health'
      }
    }
  });
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'An unexpected error occurred' });
});

// Only start listening when run directly (not when imported by Vercel)
if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PMAV Viewer running on http://localhost:${PORT}`);
    console.log(`API documentation available at http://localhost:${PORT}/api`);
  });
}

// Export for Vercel serverless
module.exports = app;
