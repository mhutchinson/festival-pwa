import React from 'react';

export function PageMapDiagram({ areaId, onNavigatePage }) {
  return (
    <div style={{
      width: '100%',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '2px solid var(--border-color)',
      background: 'var(--bg-map-surface)',
      margin: '16px 0',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <svg
        viewBox="0 0 760 480"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          <pattern id="book-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="760" height="480" fill="url(#book-grid)" />

        {/* Master Map View */}
        {areaId === 'master' && (
          <g>
            {/* Village Hall */}
            <g cursor="pointer" onClick={() => onNavigatePage && onNavigatePage('map-village-hall')}>
              <rect x="40" y="40" width="180" height="130" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
              <text x="54" y="70" fill="#0369a1" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">1. VILLAGE HALL</text>
              <text x="54" y="92" fill="#0369a1" fontSize="11">Overflow Parking & Lane</text>
              <text x="54" y="150" fill="#0284c7" fontSize="11" fontWeight="700">Go to Page 4 →</text>
            </g>

            {/* Reception */}
            <g cursor="pointer" onClick={() => onNavigatePage && onNavigatePage('map-reception')}>
              <rect x="40" y="210" width="200" height="170" rx="10" fill="#cff4fc" stroke="#0891b2" strokeWidth="2.5" />
              <text x="54" y="240" fill="#0e7490" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">2. RECEPTION</text>
              <text x="54" y="262" fill="#0e7490" fontSize="11">Welcome, Parking & Dropoff</text>
              <text x="54" y="360" fill="#0891b2" fontSize="11" fontWeight="700">Go to Page 5 →</text>
            </g>

            {/* Field */}
            <g cursor="pointer" onClick={() => onNavigatePage && onNavigatePage('map-field')}>
              <rect x="270" y="40" width="450" height="190" rx="10" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
              <text x="286" y="70" fill="#047857" fontSize="16" fontWeight="700" fontFamily="Outfit, sans-serif">3. THE FIELD & ATTRACTIONS</text>
              <text x="286" y="92" fill="#047857" fontSize="11">Fire Pit • Tractor Shed • Campervans • Walking Tour</text>
              <text x="286" y="210" fill="#059669" fontSize="11" fontWeight="700">Go to Page 6 →</text>
            </g>

            {/* Garden */}
            <g cursor="pointer" onClick={() => onNavigatePage && onNavigatePage('map-garden')}>
              <rect x="270" y="250" width="220" height="190" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
              <text x="286" y="280" fill="#b45309" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">4. THE GARDEN</text>
              <text x="286" y="302" fill="#b45309" fontSize="11">Central Crossroads Hub</text>
              <text x="286" y="420" fill="#d97706" fontSize="11" fontWeight="700">Go to Page 7 →</text>
            </g>

            {/* Conservatory */}
            <g cursor="pointer" onClick={() => onNavigatePage && onNavigatePage('map-conservatory')}>
              <rect x="510" y="250" width="210" height="90" rx="10" fill="#fce7f3" stroke="#db2777" strokeWidth="2.5" />
              <text x="524" y="276" fill="#be185d" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">5. CONSERVATORY</text>
              <text x="524" y="296" fill="#be185d" fontSize="11">Chill Lounge & Restrooms</text>
              <text x="524" y="324" fill="#db2777" fontSize="11" fontWeight="700">Go to Page 8 →</text>
            </g>

            {/* House */}
            <g cursor="pointer" onClick={() => onNavigatePage && onNavigatePage('map-house')}>
              <rect x="510" y="355" width="210" height="85" rx="10" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.5" />
              <text x="524" y="380" fill="#b91c1c" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">6. MAIN HOUSE</text>
              <text x="524" y="400" fill="#b91c1c" fontSize="11">Kitchen & Toilet</text>
              <text x="524" y="426" fill="#dc2626" fontSize="11" fontWeight="700">Go to Page 9 →</text>
            </g>

            {/* Interconnecting Paths */}
            <line x1="220" y1="105" x2="270" y2="280" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />
            <line x1="240" y1="290" x2="270" y2="290" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />
            <line x1="380" y1="230" x2="380" y2="250" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />
            <line x1="490" y1="295" x2="510" y2="295" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />
            <line x1="490" y1="390" x2="510" y2="390" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />
          </g>
        )}

        {/* Village Hall Specific Map */}
        {areaId === 'village-hall' && (
          <g>
            <rect x="60" y="50" width="640" height="380" rx="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <text x="90" y="95" fill="#0369a1" fontSize="22" fontWeight="800">PAGE 4 MAP: VILLAGE HALL & OVERFLOW PARKING</text>
            
            {/* Parking Block */}
            <rect x="120" y="140" width="280" height="180" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            <text x="140" y="180" fill="#0369a1" fontSize="16" fontWeight="700">🚗 OVERFLOW CAR PARK</text>
            <text x="140" y="210" fill="#475569" fontSize="13">Park day guest vehicles here.</text>
            <text x="140" y="235" fill="#475569" fontSize="13">Hard-standing surface.</text>

            {/* Pedestrian Lane */}
            <rect x="440" y="140" width="220" height="180" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            <text x="460" y="180" fill="#0369a1" fontSize="16" fontWeight="700">🚶 PEDESTRIAN LANE</text>
            <text x="460" y="210" fill="#475569" fontSize="13">Follow marked signs down lane</text>
            <text x="460" y="235" fill="#475569" fontSize="13">3 minutes walk to Reception (Page 5).</text>

            <line x1="400" y1="230" x2="440" y2="230" stroke="#0284c7" strokeWidth="3" strokeDasharray="4" />
          </g>
        )}

        {/* Reception Specific Map */}
        {areaId === 'reception' && (
          <g>
            <rect x="60" y="50" width="640" height="380" rx="14" fill="#cff4fc" stroke="#0891b2" strokeWidth="3" />
            <text x="90" y="95" fill="#0e7490" fontSize="22" fontWeight="800">PAGE 5 MAP: RECEPTION & ARRIVAL HUB</text>
            
            {/* Reception Arch */}
            <rect x="100" y="130" width="250" height="110" rx="8" fill="#ffffff" stroke="#0891b2" strokeWidth="2" />
            <text x="120" y="165" fill="#0e7490" fontSize="16" fontWeight="700">📍 MAIN RECEPTION ARCH</text>
            <text x="120" y="195" fill="#475569" fontSize="13">Check-in, wristbands & programs.</text>

            {/* Dropoff */}
            <rect x="380" y="130" width="270" height="110" rx="8" fill="#ffffff" stroke="#0891b2" strokeWidth="2" />
            <text x="400" y="165" fill="#0e7490" fontSize="16" fontWeight="700">🚕 GUEST DROP-OFF BAY</text>
            <text x="400" y="195" fill="#475569" fontSize="13">5-minute passenger loading zone.</text>

            {/* Main Car Park */}
            <rect x="100" y="260" width="250" height="130" rx="8" fill="#ffffff" stroke="#0891b2" strokeWidth="2" />
            <text x="120" y="295" fill="#0e7490" fontSize="16" fontWeight="700">🅿️ MAIN GUEST CAR PARK</text>
            <text x="120" y="325" fill="#475569" fontSize="13">Primary day & evening parking.</text>

            {/* Campervan Route */}
            <rect x="380" y="260" width="270" height="130" rx="8" fill="#ffffff" stroke="#0891b2" strokeWidth="2" />
            <text x="400" y="295" fill="#0e7490" fontSize="16" fontWeight="700">🚐 CAMPERVAN ROUTE</text>
            <text x="400" y="325" fill="#475569" fontSize="13">Grass perimeter track to Field (Page 6).</text>
          </g>
        )}

        {/* Field Specific Map */}
        {areaId === 'field' && (
          <g>
            <rect x="60" y="50" width="640" height="380" rx="14" fill="#d1fae5" stroke="#059669" strokeWidth="3" />
            <text x="90" y="95" fill="#047857" fontSize="22" fontWeight="800">PAGE 6 MAP: THE FIELD & ATTRACTIONS</text>
            
            {/* Fire pit */}
            <rect x="100" y="130" width="260" height="120" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <text x="120" y="165" fill="#047857" fontSize="16" fontWeight="700">🔥 FESTIVAL FIRE PIT</text>
            <text x="120" y="195" fill="#475569" fontSize="13">Evening campfire & blankets.</text>
            <text x="120" y="220" fill="#059669" fontSize="12" fontWeight="700">See Page 10 for Sign →</text>

            {/* Tractor Shed */}
            <rect x="390" y="130" width="270" height="120" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <text x="410" y="165" fill="#047857" fontSize="16" fontWeight="700">🚜 TRACTOR SHED BAR</text>
            <text x="410" y="195" fill="#475569" fontSize="13">Acoustic stage & craft kegs.</text>
            <text x="410" y="220" fill="#059669" fontSize="12" fontWeight="700">See Page 11 for Sign →</text>

            {/* Campervan Pitch */}
            <rect x="100" y="270" width="260" height="120" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <text x="120" y="305" fill="#047857" fontSize="16" fontWeight="700">🚐 CAMPERVAN PARKING</text>
            <text x="120" y="335" fill="#475569" fontSize="13">Overnight camper field pitch.</text>

            {/* Walking Tour */}
            <rect x="390" y="270" width="270" height="120" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <text x="410" y="305" fill="#047857" fontSize="16" fontWeight="700">🧭 WALKING TOUR TRAIL</text>
            <text x="410" y="335" fill="#475569" fontSize="13">15-minute nature & history trail.</text>
            <text x="410" y="360" fill="#059669" fontSize="12" fontWeight="700">See Page 12 for Tour →</text>
          </g>
        )}

        {/* Garden Specific Map */}
        {areaId === 'garden' && (
          <g>
            <rect x="60" y="50" width="640" height="380" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
            <text x="90" y="95" fill="#b45309" fontSize="22" fontWeight="800">PAGE 7 MAP: THE GARDEN CROSSROADS</text>
            
            <rect x="150" y="150" width="460" height="200" rx="12" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
            <text x="180" y="195" fill="#b45309" fontSize="18" fontWeight="700">🌸 CENTRAL GARDEN CROSSROADS</text>
            <text x="180" y="230" fill="#475569" fontSize="14">• North Path: Leads straight to The Field (Page 6)</text>
            <text x="180" y="255" fill="#475569" fontSize="14">• West Path: Leads back to Reception (Page 5)</text>
            <text x="180" y="280" fill="#475569" fontSize="14">• East Path: Veranda into Conservatory (Page 8)</text>
            <text x="180" y="305" fill="#475569" fontSize="14">• South Path: Lawn walk to Main House (Page 9)</text>
          </g>
        )}

        {/* Conservatory Specific Map */}
        {areaId === 'conservatory' && (
          <g>
            <rect x="60" y="50" width="640" height="380" rx="14" fill="#fce7f3" stroke="#db2777" strokeWidth="3" />
            <text x="90" y="95" fill="#be185d" fontSize="22" fontWeight="800">PAGE 8 MAP: CONSERVATORY & LOUNGE</text>
            
            <rect x="120" y="140" width="250" height="220" rx="8" fill="#ffffff" stroke="#db2777" strokeWidth="2" />
            <text x="140" y="180" fill="#be185d" fontSize="16" fontWeight="700">☕ CHILL OUT LOUNGE</text>
            <text x="140" y="215" fill="#475569" fontSize="13">Indoor sofas & power outlets.</text>
            <text x="140" y="240" fill="#475569" fontSize="13">Quiet soundproof glass space.</text>

            <rect x="390" y="140" width="260" height="220" rx="8" fill="#ffffff" stroke="#db2777" strokeWidth="2" />
            <text x="410" y="180" fill="#be185d" fontSize="16" fontWeight="700">🚻 RESTROOM FACILITY</text>
            <text x="410" y="215" fill="#475569" fontSize="13">Accessible unisex bathroom.</text>
            <text x="410" y="240" fill="#475569" fontSize="13">Baby changing station.</text>
            <text x="410" y="275" fill="#db2777" fontSize="12" fontWeight="700">See Page 14 for Details →</text>
          </g>
        )}

        {/* House Specific Map */}
        {areaId === 'house' && (
          <g>
            <rect x="60" y="50" width="640" height="380" rx="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
            <text x="90" y="95" fill="#b91c1c" fontSize="22" fontWeight="800">PAGE 9 MAP: MAIN HOUSE & KITCHEN</text>
            
            <rect x="120" y="140" width="250" height="220" rx="8" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            <text x="140" y="180" fill="#b91c1c" fontSize="16" fontWeight="700">🍲 FESTIVAL KITCHEN</text>
            <text x="140" y="215" fill="#475569" fontSize="13">Teas, coffee, water refills.</text>
            <text x="140" y="240" fill="#475569" fontSize="13">Ice buckets & snacks.</text>
            <text x="140" y="275" fill="#dc2626" fontSize="12" fontWeight="700">See Page 13 for Sign →</text>

            <rect x="390" y="140" width="260" height="220" rx="8" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            <text x="410" y="180" fill="#b91c1c" fontSize="16" fontWeight="700">🚽 GROUND FLOOR TOILET</text>
            <text x="410" y="215" fill="#475569" fontSize="13">Located off main hallway.</text>
            <text x="410" y="275" fill="#dc2626" fontSize="12" fontWeight="700">See Page 14 for Details →</text>
          </g>
        )}

      </svg>
    </div>
  );
}
