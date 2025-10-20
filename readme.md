# Jamaica Solar Potential 🌞

A web application for calculating solar energy potential and return on investment for Jamaican locations.

## Project Overview

This project was developed as part of the PHYS3671 Solar Power course, creating a comprehensive solar analysis tool specifically for Jamaica. The application calculates solar positioning, radiation data, and financial returns using established solar radiation formulas.

## Features

### 🗺️ Solar Map
- Interactive Jamaica map using Leaflet.js
- Parish-based solar data visualization
- Future integration with live weather station data

### ⚡ Solar Power Calculator
- Real-time solar position calculations
- Key metrics: solar altitude, zenith angle, declination, azimuth
- Optimal panel tilt and orientation recommendations
- Peak sun hours and daily irradiation estimates

### 💰 ROI Calculator
- Financial analysis of solar investments
- Payback period calculations
- Annual savings estimates
- System cost vs. benefit analysis

### 📊 Scientific Foundation
All calculations are based on solar radiation formulas from the PHYS3671 course:
- Solar declination: `sin δ = 0.39795·cos[0.98563·(dₙ - 173)]`
- Solar altitude: `sin(α) = sin(φ)sin(δ) + cos(φ)cos(δ)cos(h)`
- Hour angle: `h = 15° × (solar_time - 12)`
- And more...

## File Structure