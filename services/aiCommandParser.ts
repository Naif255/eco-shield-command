/**
 * AI Command Parser Service
 * Extracts intents from natural language commands with bilingual support
 */

import { allZones, floodZones, fireZones, pestZones } from '@/data/geoJsonData';

// =============================================================================
// TYPES
// =============================================================================

export type CommandType =
  | 'show_layer'
  | 'hide_layer'
  | 'show_all'
  | 'hide_all'
  | 'status'
  | 'flood_report'
  | 'fire_report'
  | 'pest_report'
  | 'help'
  | 'coordinates'
  | 'unknown';

export type LayerType = 'floods' | 'fires' | 'pests';

export interface CommandResult {
  type: CommandType;
  layer?: LayerType;
  response: BilingualString;
  success: boolean;
}

export interface BilingualString {
  en: string;
  ar: string;
}

// =============================================================================
// COMMAND PATTERNS
// =============================================================================

interface CommandPattern {
  patterns: RegExp[];
  type: CommandType;
  layer?: LayerType;
}

const layerCommands: CommandPattern[] = [
  // Show floods
  {
    patterns: [/show\s+flood/i, /أظهر\s+السيول/i, /اظهر\s+الفيضان/i],
    type: 'show_layer',
    layer: 'floods',
  },
  // Hide floods
  {
    patterns: [/hide\s+flood/i, /أخفِ\s+السيول/i, /اخفي\s+الفيضان/i],
    type: 'hide_layer',
    layer: 'floods',
  },
  // Show fires
  {
    patterns: [/show\s+fire/i, /أظهر\s+الحرائق/i, /اظهر\s+الحريق/i],
    type: 'show_layer',
    layer: 'fires',
  },
  // Hide fires
  {
    patterns: [/hide\s+fire/i, /أخفِ\s+الحرائق/i, /اخفي\s+الحريق/i],
    type: 'hide_layer',
    layer: 'fires',
  },
  // Show pests
  {
    patterns: [/show\s+pest/i, /أظهر\s+الآفات/i, /اظهر\s+الافات/i],
    type: 'show_layer',
    layer: 'pests',
  },
  // Hide pests
  {
    patterns: [/hide\s+pest/i, /أخفِ\s+الآفات/i, /اخفي\s+الافات/i],
    type: 'hide_layer',
    layer: 'pests',
  },
  // Show all
  {
    patterns: [/show\s+all/i, /أظهر\s+الكل/i, /اظهر\s+الجميع/i],
    type: 'show_all',
  },
  // Hide all
  {
    patterns: [/hide\s+all/i, /أخفِ\s+الكل/i, /اخفي\s+الجميع/i],
    type: 'hide_all',
  },
];

const queryPatterns: CommandPattern[] = [
  // Status
  {
    patterns: [/status/i, /الوضع/i, /overview/i, /نظرة عامة/i],
    type: 'status',
  },
  // Flood report
  {
    patterns: [/flood/i, /سيول/i, /فيضان/i, /water\s+level/i, /مياه/i],
    type: 'flood_report',
  },
  // Fire report
  {
    patterns: [/fire/i, /حريق/i, /حرائق/i, /temperature/i, /درجة الحرارة/i],
    type: 'fire_report',
  },
  // Pest report
  {
    patterns: [/pest/i, /آفات/i, /افات/i, /infestation/i, /inspection/i],
    type: 'pest_report',
  },
  // Help
  {
    patterns: [/help/i, /مساعدة/i, /commands?/i, /أوامر/i],
    type: 'help',
  },
  // Coordinates
  {
    patterns: [/coordinates?/i, /location/i, /موقع/i, /إحداثيات/i],
    type: 'coordinates',
  },
];

// =============================================================================
// RESPONSE GENERATORS
// =============================================================================

const layerResponses: Record<string, BilingualString> = {
  'show_floods': {
    en: 'Flood zones are now visible on the map.',
    ar: 'مناطق الفيضانات مرئية الآن على الخريطة.',
  },
  'hide_floods': {
    en: 'Flood zones are now hidden.',
    ar: 'مناطق الفيضانات مخفية الآن.',
  },
  'show_fires': {
    en: 'Fire zones are now visible on the map.',
    ar: 'مناطق الحرائق مرئية الآن على الخريطة.',
  },
  'hide_fires': {
    en: 'Fire zones are now hidden.',
    ar: 'مناطق الحرائق مخفية الآن.',
  },
  'show_pests': {
    en: 'Pest zones are now visible on the map.',
    ar: 'مناطق الآفات مرئية الآن على الخريطة.',
  },
  'hide_pests': {
    en: 'Pest zones are now hidden.',
    ar: 'مناطق الآفات مخفية الآن.',
  },
  'show_all': {
    en: 'All mission layers are now visible.',
    ar: 'جميع طبقات المهمة مرئية الآن.',
  },
  'hide_all': {
    en: 'All mission layers are now hidden.',
    ar: 'جميع طبقات المهمة مخفية الآن.',
  },
};

function generateStatusResponse(): BilingualString {
  const totalZones = allZones.length;
  const criticalZones = allZones.filter(z => z.properties.riskLevel === 'critical').length;
  const highZones = allZones.filter(z => z.properties.riskLevel === 'high').length;

  return {
    en: `📊 System Status Overview
━━━━━━━━━━━━━━━━━━

• Total Monitored Zones: ${totalZones}
• Flood Zones: ${floodZones.length}
• Fire Zones: ${fireZones.length}
• Pest Zones: ${pestZones.length}

⚠️ Critical Alerts: ${criticalZones}
⚡ High Priority: ${highZones}

All field reports are up to date.`,
    ar: `📊 نظرة عامة على النظام
━━━━━━━━━━━━━━━━━━

• إجمالي المناطق المراقبة: ${totalZones}
• مناطق الفيضانات: ${floodZones.length}
• مناطق الحرائق: ${fireZones.length}
• مناطق الآفات: ${pestZones.length}

⚠️ التنبيهات الحرجة: ${criticalZones}
⚡ الأولوية العالية: ${highZones}

جميع التقارير الميدانية محدثة.`,
  };
}

function generateFloodResponse(): BilingualString {
  const criticalFlood = floodZones.find(z => z.properties.riskLevel === 'critical');
  const floodReport = floodZones.map(z => {
    const props = z.properties;
    const risk = props.riskLevel.toUpperCase();
    return `• ${props.name}: ${risk}\n  Level: ${props.predictedWaterLevel}cm | Rain: ${props.rainfallRate}mm/h`;
  }).join('\n\n');

  return {
    en: `🌊 Flood Field Reports
━━━━━━━━━━━━━━━━━━

${floodReport}

Click on any flood zone for detailed report.`,
    ar: `🌊 تقارير الفيضانات الميدانية
━━━━━━━━━━━━━━━━━━

${criticalFlood ? `⚠️ تنبيه: ${criticalFlood.properties.nameAr} في حالة حرجة` : 'الوضع مستقر'}

انقر على أي منطقة فيضان للحصول على تقرير مفصل.`,
  };
}

function generateFireResponse(): BilingualString {
  const fireReport = fireZones.map(z => {
    const props = z.properties;
    const risk = props.riskLevel.toUpperCase();
    return `• ${props.name}: ${risk}\n  Temp: ${props.temperature} | Wind: ${props.windSpeed} | Humidity: ${props.humidity}`;
  }).join('\n\n');

  return {
    en: `🔥 Fire Risk Field Reports
━━━━━━━━━━━━━━━━━━

${fireReport}

⚠️ Extreme conditions in mountainous areas.`,
    ar: `🔥 تقارير مخاطر الحرائق الميدانية
━━━━━━━━━━━━━━━━━━

⚠️ ظروف قاسية في المناطق الجبلية.

انقر على أي منطقة حريق للحصول على تقرير مفصل.`,
  };
}

function generatePestResponse(): BilingualString {
  const totalCases = pestZones.reduce((sum, z) => sum + (z.properties.activeCases || 0), 0);
  const totalBuildings = pestZones.reduce((sum, z) => sum + (z.properties.affectedBuildings || 0), 0);

  const pestReport = pestZones.map(z => {
    const props = z.properties;
    const risk = props.riskLevel.toUpperCase();
    return `• ${props.name}: ${risk}\n  Cases: ${props.activeCases} | Buildings: ${props.affectedBuildings}\n  Last Inspection: ${props.lastFieldInspection}`;
  }).join('\n\n');

  return {
    en: `🐛 Pest Control Field Reports
━━━━━━━━━━━━━━━━━━

Total Active Cases: ${totalCases}
Affected Buildings: ${totalBuildings}

${pestReport}`,
    ar: `🐛 تقارير مكافحة الآفات الميدانية
━━━━━━━━━━━━━━━━━━

إجمالي الحالات النشطة: ${totalCases}
المباني المتضررة: ${totalBuildings}

انقر على أي منطقة آفات للحصول على تقرير مفصل.`,
  };
}

function generateHelpResponse(): BilingualString {
  return {
    en: `📖 Available Commands
━━━━━━━━━━━━━━━━━━

Layer Control:
• "Show/Hide flood zones"
• "Show/Hide fire zones"
• "Show/Hide pest zones"
• "Show all" / "Hide all"

Data Queries:
• "Status" - System overview
• "Flood report" - Flood conditions
• "Fire report" - Fire risk data
• "Pest report" - Pest control data`,
    ar: `📖 الأوامر المتاحة
━━━━━━━━━━━━━━━━━━

التحكم في الطبقات:
• "أظهر/أخفِ السيول"
• "أظهر/أخفِ الحرائق"
• "أظهر/أخفِ الآفات"

استعلامات البيانات:
• "الوضع" - نظرة عامة
• "تقرير السيول" - حالة الفيضانات
• "تقرير الحرائق" - بيانات مخاطر الحرائق
• "تقرير الآفات" - بيانات مكافحة الآفات`,
  };
}

function generateCoordinatesResponse(): BilingualString {
  return {
    en: `📍 Ha'il Command Center
━━━━━━━━━━━━━━━━━━

Location: Ha'il, Saudi Arabia
Center Coordinates: 27.5219°N, 41.6965°E

Zone Coverage:
• Northern Boundary: 27.56°N
• Southern Boundary: 27.48°N
• Eastern Boundary: 41.75°E
• Western Boundary: 41.66°E`,
    ar: `📍 مركز قيادة حائل
━━━━━━━━━━━━━━━━━━

الموقع: حائل، المملكة العربية السعودية
الإحداثيات: 27.5219°N, 41.6965°E

تغطية المنطقة:
• الحدود الشمالية: 27.56°N
• الحدود الجنوبية: 27.48°N
• الحدود الشرقية: 41.75°E
• الحدود الغربية: 41.66°E`,
  };
}

function generateUnknownResponse(input: string): BilingualString {
  return {
    en: `I understand you're asking about "${input}".

For specific information, try:
• "status" for system overview
• "flood/fire/pest report" for field data
• "help" for available commands

Or click on any map zone to view its detailed field report.`,
    ar: `أفهم أنك تسأل عن "${input}".

للحصول على معلومات محددة، جرب:
• "الوضع" لنظرة عامة
• "تقرير السيول/الحرائق/الآفات"
• "مساعدة" للأوامر المتاحة

أو انقر على أي منطقة على الخريطة لعرض تقريرها المفصل.`,
  };
}

// =============================================================================
// MAIN PARSER FUNCTION
// =============================================================================

/**
 * Parse user input and extract command intent
 */
export function parseCommand(input: string): CommandResult {
  const normalizedInput = input.trim();

  // Check layer commands first (they have actions)
  for (const cmd of layerCommands) {
    for (const pattern of cmd.patterns) {
      if (pattern.test(normalizedInput)) {
        const responseKey = cmd.layer
          ? `${cmd.type === 'show_layer' ? 'show' : 'hide'}_${cmd.layer}`
          : cmd.type;

        return {
          type: cmd.type,
          layer: cmd.layer,
          response: layerResponses[responseKey] || { en: 'Command executed.', ar: 'تم تنفيذ الأمر.' },
          success: true,
        };
      }
    }
  }

  // Check query patterns
  for (const cmd of queryPatterns) {
    for (const pattern of cmd.patterns) {
      if (pattern.test(normalizedInput)) {
        let response: BilingualString;

        switch (cmd.type) {
          case 'status':
            response = generateStatusResponse();
            break;
          case 'flood_report':
            response = generateFloodResponse();
            break;
          case 'fire_report':
            response = generateFireResponse();
            break;
          case 'pest_report':
            response = generatePestResponse();
            break;
          case 'help':
            response = generateHelpResponse();
            break;
          case 'coordinates':
            response = generateCoordinatesResponse();
            break;
          default:
            response = generateUnknownResponse(normalizedInput);
        }

        return {
          type: cmd.type,
          response,
          success: true,
        };
      }
    }
  }

  // Unknown command
  return {
    type: 'unknown',
    response: generateUnknownResponse(normalizedInput),
    success: false,
  };
}

/**
 * Check if a command is a layer control command
 */
export function isLayerCommand(result: CommandResult): boolean {
  return ['show_layer', 'hide_layer', 'show_all', 'hide_all'].includes(result.type);
}

/**
 * Format bilingual response for display
 */
export function formatResponse(response: BilingualString): string {
  return `${response.en}\n\n━━━━━━━━━━━━━━━━━━\n${response.ar}`;
}
