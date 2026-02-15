import { Feature, Polygon } from 'geojson';

export type MissionType = 'floods' | 'fires' | 'pests';

export interface ZoneCoordinates {
  lat: number;
  lng: number;
}

// Actionable Intelligence for Decision Makers
export interface ThreatIntelligence {
  // Executive Summary
  threatScenario: string; // English label
  threatScenarioAr: string; // Arabic VALUE (the actual scenario)
  timeToImpact: string; // e.g., "45 Minutes"
  timeToImpactAr: string;
  urgencyLevel: 'immediate' | 'urgent' | 'elevated' | 'monitoring';

  // Predictive Risk Assessment
  riskProbability: number; // 0-100 percentage
  riskDriver: string; // English label for risk driver
  riskDriverValueAr: string; // Arabic value e.g., "مؤشر الجفاف: حرج"

  // Impact Analysis (Values in Arabic)
  atRiskAssets: string[]; // English labels for display
  atRiskAssetsAr: string[]; // Arabic VALUES (actual asset names)
  populationAtRisk: number;
  economicImpactAr: string; // Arabic value e.g., "١٥ مليون ريال"

  // Resource Readiness (Values in Arabic - Ha'il specific)
  nearestResponseUnit: string; // English label
  nearestResponseUnitAr: string; // Arabic VALUE - real Ha'il names
  unitDistance: string;
  unitETA: string;
  resourceGap?: string; // English label
  resourceGapAr?: string; // Arabic VALUE
  availableResourcesAr: string[]; // Arabic VALUES

  // AI Strategic Recommendation (SOFT proposals in Arabic)
  aiRecommendation: string; // English summary
  aiRecommendationAr: string; // Arabic VALUE - soft proposal
  recommendedActions: string[]; // English labels
  recommendedActionsAr: string[]; // Arabic VALUES - proposals
  confidenceScore: number; // 0-100
}

export interface ZoneProperties {
  id: string;
  databaseId: string; // Unique Zone Database ID for technical precision
  name: string;
  nameAr: string;
  mission: MissionType;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  coordinates: ZoneCoordinates; // Zone centroid coordinates

  // Actionable Intelligence (Decision-Maker Data)
  intelligence: ThreatIntelligence;

  // Flood-specific properties (Field Report Data)
  predictedWaterLevel?: number; // in cm
  rainfallRate?: number; // mm/h
  waterLevel?: string; // Current observed level
  flowRate?: string;

  // Fire-specific properties (Field Report Data)
  temperature?: string;
  windSpeed?: string;
  windDirection?: number; // degrees (0-360, 0=N, 90=E, 180=S, 270=W)
  humidity?: string;

  // Pest-specific properties (Breeding Ground Detection - Prevention Focus)
  breedingGroundType?: 'stagnant_water' | 'dense_thickets'; // مياه راكدة أو أحراش كثيفة
  breedingGroundTypeAr?: string; // Arabic label for type
  detectedHotspots?: number;
  lastDroneInspection?: string;

  // 24-Hour Forecast Data (Predictive, not historical)
  forecastData?: Array<{ time: string; value: number; predicted: boolean }>;
}

export type GeoJSONFeature = Feature<Polygon, ZoneProperties>;

// Torrent Risk Zones - مخاطر السيول - Following Wadi Al-Adireh path and natural drainage patterns
export const floodZones: GeoJSONFeature[] = [
  {
    type: 'Feature',
    properties: {
      id: 'flood-1',
      databaseId: 'HSL-ZN-001-NW',
      name: 'Wadi Al-Adireh - Upper Basin',
      nameAr: 'وادي الأديرع - الحوض العلوي',
      mission: 'floods',
      riskLevel: 'critical',
      coordinates: { lat: 27.5356, lng: 41.6892 },
      intelligence: {
        threatScenario: 'Imminent Torrent Risk',
        threatScenarioAr: 'خطر سيول وشيك - تدفق مياه أمطار من المرتفعات الشمالية',
        timeToImpact: '45 Minutes',
        timeToImpactAr: '٤٥ دقيقة',
        urgencyLevel: 'immediate',
        riskProbability: 94,
        riskDriver: 'Rainfall Intensity Index',
        riskDriverValueAr: 'مؤشر شدة الأمطار: حرج جداً (٢٨.٥ مم/ساعة)',
        atRiskAssets: ['Hospital', 'School', 'Bridge', 'Water Plant'],
        atRiskAssetsAr: ['مستشفى الملك خالد', 'مدرسة ابن رشد الثانوية', 'جسر طريق المدينة', 'محطة تحلية حي الصناعية'],
        populationAtRisk: 3200,
        economicImpactAr: '١٥ مليون ريال (تقديري)',
        nearestResponseUnit: 'Civil Defense Center',
        nearestResponseUnitAr: 'مركز الدفاع المدني بحي الصناعية',
        unitDistance: '4.2km',
        unitETA: '8 mins',
        resourceGap: 'Equipment Shortage',
        resourceGapAr: 'نقص: مضختان إضافيتان، قارب إنقاذ واحد',
        availableResourcesAr: ['٣ مركبات طوارئ جاهزة', '١٢ فرد من الدفاع المدني', '٥٠٠ كيس رمل'],
        aiRecommendation: 'Precautionary Deployment Recommended',
        aiRecommendationAr: 'نوصي برفع درجة الجاهزية في مركز الدفاع المدني بحي الصناعية. مقترح: إرسال فرق استكشاف احترازية لتقييم مسار السيل المتوقع قبل وصوله.',
        recommendedActions: ['Deploy scout teams', 'Pre-position barriers', 'Alert residents', 'Coordinate traffic'],
        recommendedActionsAr: ['مقترح: إرسال فرق استكشاف احترازية', 'مقترح: تموضع حواجز الحماية مسبقاً', 'مقترح: تنبيه السكان عبر نظام الإنذار', 'مقترح: التنسيق مع المرور لتحويل الطرق'],
        confidenceScore: 94,
      },
      predictedWaterLevel: 245,
      rainfallRate: 28.5,
      waterLevel: '2.45m',
      flowRate: '920 m³/s',
      forecastData: [
        { time: 'Now', value: 180, predicted: false },
        { time: '+2h', value: 210, predicted: true },
        { time: '+4h', value: 245, predicted: true },
        { time: '+6h', value: 260, predicted: true },
        { time: '+12h', value: 220, predicted: true },
        { time: '+18h', value: 180, predicted: true },
        { time: '+24h', value: 150, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.6820, 27.5380],
        [41.6865, 27.5395],
        [41.6920, 27.5385],
        [41.6955, 27.5355],
        [41.6940, 27.5315],
        [41.6890, 27.5295],
        [41.6845, 27.5310],
        [41.6815, 27.5345],
        [41.6820, 27.5380],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'flood-2',
      databaseId: 'HSL-ZN-002-CE',
      name: 'Wadi Al-Adireh - Central Channel',
      nameAr: 'وادي الأديرع - المجرى الأوسط',
      mission: 'floods',
      riskLevel: 'high',
      coordinates: { lat: 27.5195, lng: 41.6978 },
      intelligence: {
        threatScenario: 'Elevated Torrent Risk',
        threatScenarioAr: 'احتمالية سيول مرتفعة - تجمع مياه متوقع في المجرى الرئيسي',
        timeToImpact: '2 Hours',
        timeToImpactAr: 'ساعتان',
        urgencyLevel: 'urgent',
        riskProbability: 78,
        riskDriver: 'Upstream Flow Rate',
        riskDriverValueAr: 'معدل تدفق المنبع: مرتفع (٦٨٥ م³/ث)',
        atRiskAssets: ['Market', 'Mosque', 'Residential'],
        atRiskAssetsAr: ['سوق حي المحطة الشعبي', 'جامع الأمير سلطان', 'عمارات حي النقرة السكنية'],
        populationAtRisk: 1800,
        economicImpactAr: '٨ مليون ريال (تقديري)',
        nearestResponseUnit: 'Civil Defense Center',
        nearestResponseUnitAr: 'مركز الدفاع المدني بحي المحطة',
        unitDistance: '2.8km',
        unitETA: '5 mins',
        resourceGap: 'Equipment Shortage',
        resourceGapAr: 'نقص: مضخة سحب إضافية واحدة',
        availableResourcesAr: ['٢ مركبة طوارئ', '٨ أفراد', '٣٠٠ كيس رمل'],
        aiRecommendation: 'Standby Alert Recommended',
        aiRecommendationAr: 'نوصي بإصدار تنبيه استعداد لسكان حي النقرة. مقترح: تجهيز حواجز الحماية عند مداخل السوق الشعبي تحسباً.',
        recommendedActions: ['Issue standby alert', 'Pre-position barriers', 'Monitor upstream'],
        recommendedActionsAr: ['مقترح: إصدار تنبيه استعداد للسكان', 'مقترح: تجهيز حواجز الحماية مسبقاً', 'مقترح: مراقبة مستمرة للمنبع'],
        confidenceScore: 87,
      },
      predictedWaterLevel: 182,
      rainfallRate: 22.3,
      waterLevel: '1.82m',
      flowRate: '685 m³/s',
      forecastData: [
        { time: 'Now', value: 140, predicted: false },
        { time: '+2h', value: 165, predicted: true },
        { time: '+4h', value: 182, predicted: true },
        { time: '+6h', value: 175, predicted: true },
        { time: '+12h', value: 150, predicted: true },
        { time: '+18h', value: 120, predicted: true },
        { time: '+24h', value: 100, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.6905, 27.5230],
        [41.6960, 27.5245],
        [41.7025, 27.5220],
        [41.7050, 27.5175],
        [41.7030, 27.5140],
        [41.6975, 27.5125],
        [41.6920, 27.5155],
        [41.6895, 27.5195],
        [41.6905, 27.5230],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'flood-3',
      databaseId: 'HSL-ZN-003-SE',
      name: 'Wadi Al-Adireh - Confluence Zone',
      nameAr: 'وادي الأديرع - منطقة التقاء الشعاب',
      mission: 'floods',
      riskLevel: 'medium',
      coordinates: { lat: 27.5048, lng: 41.7085 },
      intelligence: {
        threatScenario: 'Moderate Torrent Risk',
        threatScenarioAr: 'احتمالية سيول متوسطة - تجمع مياه شعاب متعددة',
        timeToImpact: '4 Hours',
        timeToImpactAr: '٤ ساعات',
        urgencyLevel: 'elevated',
        riskProbability: 52,
        riskDriver: 'Confluence Flow Prediction',
        riskDriverValueAr: 'مؤشر تجمع الشعاب: متوسط (٤٦٥ م³/ث)',
        atRiskAssets: ['Storage Facility', 'Farm Equipment'],
        atRiskAssetsAr: ['مستودعات مزارع الشمال', 'معدات زراعية ثقيلة'],
        populationAtRisk: 450,
        economicImpactAr: '٣ مليون ريال (تقديري)',
        nearestResponseUnit: 'Civil Defense Center',
        nearestResponseUnitAr: 'مركز الدفاع المدني بحي الشفا',
        unitDistance: '5.1km',
        unitETA: '12 mins',
        availableResourcesAr: ['١ مركبة طوارئ', '٤ أفراد', '٢٠٠ كيس رمل'],
        aiRecommendation: 'Monitoring Recommended',
        aiRecommendationAr: 'نوصي باستمرار المراقبة الدورية كل ٣٠ دقيقة. مقترح: تجهيز فرق تنظيف قنوات الصرف للتدخل عند الحاجة.',
        recommendedActions: ['Continue monitoring', 'Prepare drainage teams', 'Update regularly'],
        recommendedActionsAr: ['مقترح: استمرار المراقبة كل ٣٠ دقيقة', 'مقترح: تجهيز فرق صيانة قنوات الصرف', 'مقترح: تحديث التقارير بشكل دوري'],
        confidenceScore: 78,
      },
      predictedWaterLevel: 124,
      rainfallRate: 15.8,
      waterLevel: '1.24m',
      flowRate: '465 m³/s',
      forecastData: [
        { time: 'Now', value: 100, predicted: false },
        { time: '+2h', value: 110, predicted: true },
        { time: '+4h', value: 124, predicted: true },
        { time: '+6h', value: 130, predicted: true },
        { time: '+12h', value: 115, predicted: true },
        { time: '+18h', value: 95, predicted: true },
        { time: '+24h', value: 80, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.7015, 27.5095],
        [41.7080, 27.5105],
        [41.7135, 27.5075],
        [41.7150, 27.5030],
        [41.7120, 27.4995],
        [41.7065, 27.4985],
        [41.7020, 27.5015],
        [41.7005, 27.5055],
        [41.7015, 27.5095],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'flood-4',
      databaseId: 'HSL-ZN-004-SW',
      name: 'Southern Drainage Basin',
      nameAr: 'حوض تصريف جنوب حائل',
      mission: 'floods',
      riskLevel: 'low',
      coordinates: { lat: 27.4925, lng: 41.6945 },
      intelligence: {
        threatScenario: 'Low Torrent Risk',
        threatScenarioAr: 'احتمالية سيول منخفضة - الوضع مستقر',
        timeToImpact: 'N/A',
        timeToImpactAr: 'غير متوقع',
        urgencyLevel: 'monitoring',
        riskProbability: 15,
        riskDriver: 'Drainage Capacity',
        riskDriverValueAr: 'سعة التصريف: كافية (٢٨٥ م³/ث)',
        atRiskAssets: ['Farm Roads'],
        atRiskAssetsAr: ['طرق المزارع الجنوبية الفرعية'],
        populationAtRisk: 120,
        economicImpactAr: 'محدود',
        nearestResponseUnit: 'Civil Defense Center',
        nearestResponseUnitAr: 'مركز الدفاع المدني بحي أجا',
        unitDistance: '6.3km',
        unitETA: '15 mins',
        availableResourcesAr: ['١ دورية مراقبة', '٢ فرد'],
        aiRecommendation: 'Routine Monitoring',
        aiRecommendationAr: 'لا توجد توصيات عاجلة. المنطقة مستقرة. نقترح الاستمرار في المراقبة الروتينية وفق الجدول المعتاد.',
        recommendedActions: ['Standard monitoring', 'Routine patrol'],
        recommendedActionsAr: ['مقترح: استمرار المراقبة الروتينية', 'مقترح: دورية فحص دورية'],
        confidenceScore: 92,
      },
      predictedWaterLevel: 78,
      rainfallRate: 8.2,
      waterLevel: '0.78m',
      flowRate: '285 m³/s',
      forecastData: [
        { time: 'Now', value: 70, predicted: false },
        { time: '+2h', value: 75, predicted: true },
        { time: '+4h', value: 78, predicted: true },
        { time: '+6h', value: 75, predicted: true },
        { time: '+12h', value: 65, predicted: true },
        { time: '+18h', value: 55, predicted: true },
        { time: '+24h', value: 50, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.6875, 27.4975],
        [41.6935, 27.4985],
        [41.6995, 27.4955],
        [41.7015, 27.4910],
        [41.6985, 27.4875],
        [41.6925, 27.4865],
        [41.6875, 27.4895],
        [41.6855, 27.4940],
        [41.6875, 27.4975],
      ]],
    },
  },
];

// Fire Zones - جبال أجا - Wild Vegetation / أشجار برية وغطاء نباتي
export const fireZones: GeoJSONFeature[] = [
  {
    type: 'Feature',
    properties: {
      id: 'fire-1',
      databaseId: 'HPR-ZN-001-AJ',
      name: 'Jabal Aja - Northern Ridge',
      nameAr: 'جبال أجا - السفوح الشمالية',
      mission: 'fires',
      riskLevel: 'critical',
      coordinates: { lat: 27.5485, lng: 41.7245 },
      intelligence: {
        threatScenario: 'Critical Vegetation Fire Risk',
        threatScenarioAr: 'خطر اشتعال حرج - أشجار الطلح والسمر الجافة في منطقة الغطاء النباتي الكثيف',
        timeToImpact: '30 Minutes',
        timeToImpactAr: '٣٠ دقيقة',
        urgencyLevel: 'immediate',
        riskProbability: 91,
        riskDriver: 'Drought Index',
        riskDriverValueAr: 'مؤشر الجفاف: حرج جداً (رطوبة ٨٪ فقط)',
        atRiskAssets: ['Nature Reserve', 'Telecom Tower', 'Resort', 'Heritage'],
        atRiskAssetsAr: ['محمية جبال أجا الطبيعية', 'برج اتصالات STC', 'استراحات أجا السياحية', 'نقوش صخرية تاريخية'],
        populationAtRisk: 850,
        economicImpactAr: '٢٥ مليون ريال (تقديري)',
        nearestResponseUnit: 'Fire Station',
        nearestResponseUnitAr: 'محطة إطفاء حي الصناعية',
        unitDistance: '3.5km',
        unitETA: '7 mins',
        resourceGap: 'Air Support Needed',
        resourceGapAr: 'نقص: طائرة هليكوبتر إطفاء، شاحنتا مياه إضافية',
        availableResourcesAr: ['٤ سيارات إطفاء جاهزة', '٢٤ رجل إطفاء', '٢ صهريج مياه'],
        aiRecommendation: 'Precautionary Deployment Strongly Recommended',
        aiRecommendationAr: 'نوصي بشدة برفع الجاهزية القصوى في محطة إطفاء الصناعية. مقترح: إرسال فرق استطلاع لتقييم امتداد الغطاء النباتي الجاف. مقترح: التنسيق مع الدفاع المدني لطلب دعم جوي إقليمي.',
        recommendedActions: ['Deploy scout teams', 'Request air support', 'Prepare firebreaks', 'Alert tourism'],
        recommendedActionsAr: ['مقترح: إرسال فرق استطلاع ميداني', 'مقترح: طلب دعم جوي من المنطقة', 'مقترح: تجهيز خطوط الوقاية', 'مقترح: تنبيه المنشآت السياحية'],
        confidenceScore: 91,
      },
      temperature: '52°C',
      windSpeed: '24 km/h',
      windDirection: 315,
      humidity: '8%',
      forecastData: [
        { time: 'Now', value: 52, predicted: false },
        { time: '+2h', value: 54, predicted: true },
        { time: '+4h', value: 55, predicted: true },
        { time: '+6h', value: 53, predicted: true },
        { time: '+12h', value: 45, predicted: true },
        { time: '+18h', value: 38, predicted: true },
        { time: '+24h', value: 42, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.7150, 27.5520],
        [41.7220, 27.5545],
        [41.7295, 27.5510],
        [41.7340, 27.5455],
        [41.7310, 27.5400],
        [41.7245, 27.5385],
        [41.7175, 27.5420],
        [41.7140, 27.5475],
        [41.7150, 27.5520],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'fire-2',
      databaseId: 'HPR-ZN-002-AE',
      name: 'Aja Eastern Slopes',
      nameAr: 'جبال أجا - المنحدرات الشرقية',
      mission: 'fires',
      riskLevel: 'high',
      coordinates: { lat: 27.5385, lng: 41.7425 },
      intelligence: {
        threatScenario: 'High Vegetation Fire Risk',
        threatScenarioAr: 'احتمالية اشتعال مرتفعة - أشجار السدر والطلح الجافة معرضة للاشتعال',
        timeToImpact: '1.5 Hours',
        timeToImpactAr: 'ساعة ونصف',
        urgencyLevel: 'urgent',
        riskProbability: 76,
        riskDriver: 'Wind Speed + Dryness',
        riskDriverValueAr: 'مؤشر سرعة الرياح والجفاف: مرتفع (١٨ كم/س، رطوبة ١٢٪)',
        atRiskAssets: ['Hiking Trails', 'Guard Post', 'Wildlife'],
        atRiskAssetsAr: ['مسارات رحلات أجا الشرقية', 'نقطة حراسة المحمية', 'ممر الحياة البرية'],
        populationAtRisk: 180,
        economicImpactAr: '١٢ مليون ريال (تقديري)',
        nearestResponseUnit: 'Fire Station',
        nearestResponseUnitAr: 'محطة إطفاء حي المحطة',
        unitDistance: '4.8km',
        unitETA: '10 mins',
        resourceGap: 'Water Tanker Needed',
        resourceGapAr: 'نقص: صهريج مياه إضافي واحد',
        availableResourcesAr: ['٢ سيارة إطفاء', '١٢ رجل إطفاء', '١ صهريج مياه'],
        aiRecommendation: 'Elevated Readiness Recommended',
        aiRecommendationAr: 'نوصي برفع درجة الاستعداد في محطة إطفاء حي المحطة. مقترح: تجهيز فرق لإخلاء مسارات الرحلات. مقترح: إعداد خطة حرق وقائي في حال تصاعد الموقف.',
        recommendedActions: ['Elevate readiness', 'Clear trails', 'Prepare contingency', 'Alert guard posts'],
        recommendedActionsAr: ['مقترح: رفع درجة الاستعداد', 'مقترح: إخلاء المسارات السياحية', 'مقترح: إعداد خطة طوارئ بديلة', 'مقترح: تنبيه نقاط الحراسة'],
        confidenceScore: 85,
      },
      temperature: '47°C',
      windSpeed: '18 km/h',
      windDirection: 270,
      humidity: '12%',
      forecastData: [
        { time: 'Now', value: 47, predicted: false },
        { time: '+2h', value: 49, predicted: true },
        { time: '+4h', value: 51, predicted: true },
        { time: '+6h', value: 48, predicted: true },
        { time: '+12h', value: 42, predicted: true },
        { time: '+18h', value: 36, predicted: true },
        { time: '+24h', value: 40, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.7340, 27.5435],
        [41.7410, 27.5455],
        [41.7485, 27.5415],
        [41.7510, 27.5360],
        [41.7475, 27.5310],
        [41.7405, 27.5295],
        [41.7345, 27.5335],
        [41.7320, 27.5390],
        [41.7340, 27.5435],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'fire-3',
      databaseId: 'HPR-ZN-003-SV',
      name: 'Southern Vegetation Belt',
      nameAr: 'حزام الغطاء النباتي الجنوبي',
      mission: 'fires',
      riskLevel: 'medium',
      coordinates: { lat: 27.4985, lng: 41.7155 },
      intelligence: {
        threatScenario: 'Moderate Vegetation Fire Risk',
        threatScenarioAr: 'احتمالية اشتعال متوسطة - أعشاب جافة وشجيرات صحراوية',
        timeToImpact: '3 Hours',
        timeToImpactAr: '٣ ساعات',
        urgencyLevel: 'elevated',
        riskProbability: 48,
        riskDriver: 'Wind Direction Change',
        riskDriverValueAr: 'مؤشر تغير اتجاه الرياح: متوقع من الجنوب الغربي',
        atRiskAssets: ['Research Station', 'Farmland'],
        atRiskAssetsAr: ['محطة أبحاث الغطاء النباتي', 'مزارع جنوب حائل'],
        populationAtRisk: 95,
        economicImpactAr: '٥ مليون ريال (تقديري)',
        nearestResponseUnit: 'Fire Station',
        nearestResponseUnitAr: 'محطة إطفاء حي الشفا',
        unitDistance: '5.5km',
        unitETA: '14 mins',
        availableResourcesAr: ['١ سيارة إطفاء', '٦ رجال إطفاء', '١ صهريج'],
        aiRecommendation: 'Monitoring with Preparedness',
        aiRecommendationAr: 'نوصي باستمرار المراقبة مع تجهيز احترازي. مقترح: تنبيه العاملين في المزارع الجنوبية. مقترح: متابعة تغير اتجاه الرياح كل ساعة.',
        recommendedActions: ['Continue monitoring', 'Prepare firebreaks', 'Alert farm workers', 'Track wind changes'],
        recommendedActionsAr: ['مقترح: استمرار المراقبة الدورية', 'مقترح: تجهيز خطوط وقاية', 'مقترح: تنبيه عمال المزارع', 'مقترح: متابعة تغير الرياح'],
        confidenceScore: 76,
      },
      temperature: '44°C',
      windSpeed: '14 km/h',
      windDirection: 225,
      humidity: '16%',
      forecastData: [
        { time: 'Now', value: 44, predicted: false },
        { time: '+2h', value: 46, predicted: true },
        { time: '+4h', value: 47, predicted: true },
        { time: '+6h', value: 45, predicted: true },
        { time: '+12h', value: 40, predicted: true },
        { time: '+18h', value: 34, predicted: true },
        { time: '+24h', value: 38, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.7055, 27.5040],
        [41.7135, 27.5055],
        [41.7210, 27.5015],
        [41.7255, 27.4960],
        [41.7220, 27.4910],
        [41.7150, 27.4895],
        [41.7080, 27.4935],
        [41.7045, 27.4995],
        [41.7055, 27.5040],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'fire-4',
      databaseId: 'HPR-ZN-004-WS',
      name: 'Western Shrubland',
      nameAr: 'شجيرات غرب حائل',
      mission: 'fires',
      riskLevel: 'low',
      coordinates: { lat: 27.5225, lng: 41.6725 },
      intelligence: {
        threatScenario: 'Low Vegetation Fire Risk',
        threatScenarioAr: 'احتمالية اشتعال منخفضة - الرطوبة مناسبة والغطاء النباتي متفرق',
        timeToImpact: 'N/A',
        timeToImpactAr: 'غير متوقع',
        urgencyLevel: 'monitoring',
        riskProbability: 12,
        riskDriver: 'Humidity Level',
        riskDriverValueAr: 'مؤشر الرطوبة: مناسب (٢٢٪)',
        atRiskAssets: ['Shrubland'],
        atRiskAssetsAr: ['شجيرات صحراوية متفرقة'],
        populationAtRisk: 0,
        economicImpactAr: 'محدود',
        nearestResponseUnit: 'Fire Station',
        nearestResponseUnitAr: 'محطة إطفاء حي أجا',
        unitDistance: '7.2km',
        unitETA: '18 mins',
        availableResourcesAr: ['١ دورية مراقبة', '٢ فرد'],
        aiRecommendation: 'Routine Monitoring',
        aiRecommendationAr: 'لا توجد توصيات عاجلة. المنطقة مستقرة بفضل مستوى الرطوبة المناسب. نقترح الاستمرار في الدوريات الروتينية.',
        recommendedActions: ['Standard patrol', 'Monitor conditions'],
        recommendedActionsAr: ['مقترح: دورية مراقبة روتينية', 'مقترح: متابعة الظروف الجوية'],
        confidenceScore: 95,
      },
      temperature: '41°C',
      windSpeed: '10 km/h',
      windDirection: 180,
      humidity: '22%',
      forecastData: [
        { time: 'Now', value: 41, predicted: false },
        { time: '+2h', value: 43, predicted: true },
        { time: '+4h', value: 44, predicted: true },
        { time: '+6h', value: 42, predicted: true },
        { time: '+12h', value: 37, predicted: true },
        { time: '+18h', value: 32, predicted: true },
        { time: '+24h', value: 35, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.6645, 27.5275],
        [41.6715, 27.5290],
        [41.6785, 27.5255],
        [41.6805, 27.5200],
        [41.6775, 27.5155],
        [41.6705, 27.5145],
        [41.6645, 27.5180],
        [41.6625, 27.5235],
        [41.6645, 27.5275],
      ]],
    },
  },
];

// Pest Breeding Ground Detection Zones - بؤر تكاثر الآفات (Prevention Focus)
export const pestZones: GeoJSONFeature[] = [
  {
    type: 'Feature',
    properties: {
      id: 'pest-1',
      databaseId: 'HBG-ZN-001-SM',
      name: 'Central Souq District',
      nameAr: 'منطقة السوق المركزي - حي البرزان',
      mission: 'pests',
      riskLevel: 'critical',
      coordinates: { lat: 27.5215, lng: 41.6965 },
      intelligence: {
        threatScenario: 'Critical Breeding Ground Detected',
        threatScenarioAr: 'رصد بؤرة تكاثر حرجة - مياه راكدة متجمعة خلف مباني السوق القديم',
        timeToImpact: '24 Hours',
        timeToImpactAr: '٢٤ ساعة للوصول لذروة التكاثر',
        urgencyLevel: 'immediate',
        riskProbability: 89,
        riskDriver: 'Stagnant Water Index',
        riskDriverValueAr: 'مؤشر المياه الراكدة: حرج (تجمعات متعددة)',
        atRiskAssets: ['Food Market', 'Restaurants', 'Storage', 'Clinic'],
        atRiskAssetsAr: ['سوق الخضار المركزي', 'مطاعم شارع الملك فيصل', 'مستودعات المواد الغذائية', 'مركز صحي حي البرزان'],
        populationAtRisk: 5500,
        economicImpactAr: '٢ مليون ريال يومياً (خسائر محتملة)',
        nearestResponseUnit: 'Pest Control Center',
        nearestResponseUnitAr: 'مركز مكافحة الآفات البلدي - فرع وسط المدينة',
        unitDistance: '1.2km',
        unitETA: '4 mins',
        resourceGap: 'Additional Teams Needed',
        resourceGapAr: 'نقص: ٣ فرق رش إضافية، معدات شفط مياه',
        availableResourcesAr: ['٢ فريق رش متوفر', '٨ مفتشين صحيين', '٢٠٠ كجم مبيدات'],
        aiRecommendation: 'Urgent Preventive Action Recommended',
        aiRecommendationAr: 'نوصي بشدة بالتدخل الوقائي العاجل. مقترح: شفط المياه الراكدة خلف مباني السوق. مقترح: رش وقائي للمنطقة المحيطة ٢٠٠ متر. مقترح: حملة توعية لأصحاب المحلات.',
        recommendedActions: ['Drain stagnant water', 'Preventive spraying', 'Inspect facilities', 'Awareness campaign'],
        recommendedActionsAr: ['مقترح: شفط المياه الراكدة فوراً', 'مقترح: رش وقائي شامل', 'مقترح: فحص المنشآت الغذائية', 'مقترح: حملة توعية للتجار'],
        confidenceScore: 89,
      },
      breedingGroundType: 'stagnant_water',
      breedingGroundTypeAr: 'مياه راكدة',
      detectedHotspots: 8,
      lastDroneInspection: 'قبل ٤ ساعات',
      forecastData: [
        { time: 'Now', value: 65, predicted: false },
        { time: '+4h', value: 72, predicted: true },
        { time: '+8h', value: 78, predicted: true },
        { time: '+12h', value: 85, predicted: true },
        { time: '+16h', value: 89, predicted: true },
        { time: '+20h', value: 92, predicted: true },
        { time: '+24h', value: 95, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.6925, 27.5255],
        [41.6985, 27.5265],
        [41.7025, 27.5235],
        [41.7005, 27.5185],
        [41.6955, 27.5175],
        [41.6915, 27.5195],
        [41.6905, 27.5230],
        [41.6925, 27.5255],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'pest-2',
      databaseId: 'HBG-ZN-002-AG',
      name: 'Eastern Agricultural Zone',
      nameAr: 'وادي الأديرع - المنطقة الزراعية الشرقية',
      mission: 'pests',
      riskLevel: 'critical',
      coordinates: { lat: 27.5125, lng: 41.7285 },
      intelligence: {
        threatScenario: 'Critical Breeding Ground Detected',
        threatScenarioAr: 'رصد بؤرة تكاثر حرجة - أحراش كثيفة وشجيرات متشابكة في ضفاف الوادي',
        timeToImpact: '12 Hours',
        timeToImpactAr: '١٢ ساعة للوصول لذروة النشاط',
        urgencyLevel: 'immediate',
        riskProbability: 92,
        riskDriver: 'Dense Vegetation Index',
        riskDriverValueAr: 'مؤشر كثافة الأحراش: حرج (تشابك عالي)',
        atRiskAssets: ['Date Farms', 'Vegetable Farms', 'Storage', 'Irrigation'],
        atRiskAssetsAr: ['مزارع نخيل شرق حائل', 'حقول الخضار الموسمية', 'صوامع الأعلاف', 'شبكة قنوات الري'],
        populationAtRisk: 320,
        economicImpactAr: '٨ مليون ريال (قيمة المحاصيل المعرضة)',
        nearestResponseUnit: 'Agricultural Pest Unit',
        nearestResponseUnitAr: 'فريق مكافحة الآفات الزراعية - وزارة البيئة',
        unitDistance: '2.8km',
        unitETA: '6 mins',
        resourceGap: 'Aerial Support Needed',
        resourceGapAr: 'نقص: طائرة رش، ١٠٠٠ لتر مبيد حشري',
        availableResourcesAr: ['١ وحدة رش أرضية', '٤ فرق ميدانية', '٥٠٠ لتر مبيد'],
        aiRecommendation: 'Urgent Preventive Clearing Recommended',
        aiRecommendationAr: 'نوصي بشدة بإزالة الأحراش الكثيفة وقائياً. مقترح: تنسيق مع المزارعين للمعالجة المتزامنة. مقترح: رش وقائي على ضفاف الوادي. مقترح: طلب دعم من وزارة البيئة.',
        recommendedActions: ['Clear dense thickets', 'Coordinate with farmers', 'Preventive spraying', 'Request ministry support'],
        recommendedActionsAr: ['مقترح: إزالة الأحراش الكثيفة', 'مقترح: تنسيق مع المزارعين', 'مقترح: رش وقائي شامل', 'مقترح: طلب دعم وزارة البيئة'],
        confidenceScore: 92,
      },
      breedingGroundType: 'dense_thickets',
      breedingGroundTypeAr: 'أحراش كثيفة',
      detectedHotspots: 12,
      lastDroneInspection: 'قبل ساعتين',
      forecastData: [
        { time: 'Now', value: 70, predicted: false },
        { time: '+4h', value: 76, predicted: true },
        { time: '+8h', value: 82, predicted: true },
        { time: '+12h', value: 88, predicted: true },
        { time: '+16h', value: 91, predicted: true },
        { time: '+20h', value: 93, predicted: true },
        { time: '+24h', value: 95, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.7205, 27.5180],
        [41.7275, 27.5195],
        [41.7345, 27.5155],
        [41.7365, 27.5095],
        [41.7325, 27.5050],
        [41.7255, 27.5040],
        [41.7195, 27.5085],
        [41.7185, 27.5140],
        [41.7205, 27.5180],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'pest-3',
      databaseId: 'HBG-ZN-003-RS',
      name: 'Al-Salam Residential',
      nameAr: 'حي السلام السكني',
      mission: 'pests',
      riskLevel: 'high',
      coordinates: { lat: 27.5315, lng: 41.7055 },
      intelligence: {
        threatScenario: 'High-Risk Breeding Ground Detected',
        threatScenarioAr: 'رصد بؤرة تكاثر عالية الخطورة - مياه راكدة في مواقف السيارات السفلية',
        timeToImpact: '48 Hours',
        timeToImpactAr: '٤٨ ساعة للوصول لذروة التكاثر',
        urgencyLevel: 'urgent',
        riskProbability: 74,
        riskDriver: 'Underground Water Accumulation',
        riskDriverValueAr: 'مؤشر تجمع المياه: مرتفع (مواقف سفلية)',
        atRiskAssets: ['School', 'Mosque', 'Residential'],
        atRiskAssetsAr: ['مدرسة السلام الابتدائية للبنين', 'جامع حي السلام', 'عمارات سكنية ٥-١٢'],
        populationAtRisk: 2800,
        economicImpactAr: '٥٠٠ ألف ريال (تكاليف المعالجة المتوقعة)',
        nearestResponseUnit: 'Pest Control Center',
        nearestResponseUnitAr: 'مركز مكافحة الآفات البلدي - فرع الشمال',
        unitDistance: '2.1km',
        unitETA: '5 mins',
        resourceGap: 'Pump Equipment Needed',
        resourceGapAr: 'نقص: معدات شفط مياه إضافية',
        availableResourcesAr: ['١ فريق رش', '٤ مفتشين', '١٠٠ كجم مبيدات'],
        aiRecommendation: 'Preventive Drainage Recommended',
        aiRecommendationAr: 'نوصي بشفط المياه الراكدة من المواقف السفلية. مقترح: جدولة رش وقائي للمباني بالتتابع بدءاً بالمدرسة. مقترح: تنبيه السكان بضرورة التهوية.',
        recommendedActions: ['Drain basement water', 'Schedule preventive spray', 'Alert residents', 'Coordinate access'],
        recommendedActionsAr: ['مقترح: شفط المياه من المواقف', 'مقترح: جدولة رش وقائي', 'مقترح: تنبيه السكان', 'مقترح: تنسيق الوصول للمباني'],
        confidenceScore: 83,
      },
      breedingGroundType: 'stagnant_water',
      breedingGroundTypeAr: 'مياه راكدة',
      detectedHotspots: 5,
      lastDroneInspection: 'قبل يوم واحد',
      forecastData: [
        { time: 'Now', value: 45, predicted: false },
        { time: '+8h', value: 52, predicted: true },
        { time: '+16h', value: 60, predicted: true },
        { time: '+24h', value: 68, predicted: true },
        { time: '+32h', value: 74, predicted: true },
        { time: '+40h', value: 78, predicted: true },
        { time: '+48h', value: 82, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.7005, 27.5355],
        [41.7065, 27.5370],
        [41.7115, 27.5340],
        [41.7105, 27.5290],
        [41.7055, 27.5270],
        [41.7005, 27.5290],
        [41.6985, 27.5325],
        [41.7005, 27.5355],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'pest-4',
      databaseId: 'HBG-ZN-004-NQ',
      name: 'Al-Naqrah District',
      nameAr: 'حي النقرة التراثي',
      mission: 'pests',
      riskLevel: 'medium',
      coordinates: { lat: 27.5085, lng: 41.6855 },
      intelligence: {
        threatScenario: 'Moderate Breeding Ground Risk',
        threatScenarioAr: 'احتمالية بؤر تكاثر متوسطة - أحراش متفرقة حول المباني القديمة',
        timeToImpact: '1 Week',
        timeToImpactAr: 'أسبوع واحد',
        urgencyLevel: 'elevated',
        riskProbability: 48,
        riskDriver: 'Vegetation Proximity Index',
        riskDriverValueAr: 'مؤشر قرب الأحراش: متوسط',
        atRiskAssets: ['Heritage Buildings', 'Old Market'],
        atRiskAssetsAr: ['المباني التراثية في حي النقرة', 'أكشاك السوق القديم الخشبية'],
        populationAtRisk: 650,
        economicImpactAr: '١.٥ مليون ريال (أضرار محتملة للتراث)',
        nearestResponseUnit: 'Pest Control Center',
        nearestResponseUnitAr: 'مركز مكافحة الآفات البلدي - الفرع الغربي',
        unitDistance: '3.4km',
        unitETA: '8 mins',
        availableResourcesAr: ['١ فريق فحص', '٢ متخصصين', 'أجهزة كشف حديثة'],
        aiRecommendation: 'Preventive Inspection Recommended',
        aiRecommendationAr: 'نوصي بجدولة فحص وقائي شامل للمباني التراثية. مقترح: إزالة الأحراش القريبة من الأسوار. مقترح: تركيب محطات مراقبة دورية.',
        recommendedActions: ['Schedule inspection', 'Clear nearby thickets', 'Install monitors'],
        recommendedActionsAr: ['مقترح: جدولة فحص وقائي', 'مقترح: إزالة الأحراش القريبة', 'مقترح: تركيب محطات مراقبة'],
        confidenceScore: 74,
      },
      breedingGroundType: 'dense_thickets',
      breedingGroundTypeAr: 'أحراش كثيفة',
      detectedHotspots: 3,
      lastDroneInspection: 'قبل يومين',
      forecastData: [
        { time: 'Now', value: 30, predicted: false },
        { time: '+1d', value: 35, predicted: true },
        { time: '+2d', value: 40, predicted: true },
        { time: '+3d', value: 44, predicted: true },
        { time: '+5d', value: 48, predicted: true },
        { time: '+6d', value: 50, predicted: true },
        { time: '+7d', value: 52, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.6805, 27.5130],
        [41.6865, 27.5145],
        [41.6910, 27.5115],
        [41.6905, 27.5065],
        [41.6855, 27.5045],
        [41.6805, 27.5065],
        [41.6785, 27.5100],
        [41.6805, 27.5130],
      ]],
    },
  },
  {
    type: 'Feature',
    properties: {
      id: 'pest-5',
      databaseId: 'HBG-ZN-005-SF',
      name: 'Al-Shifa Gardens',
      nameAr: 'حدائق حي الشفا العامة',
      mission: 'pests',
      riskLevel: 'low',
      coordinates: { lat: 27.4955, lng: 41.7125 },
      intelligence: {
        threatScenario: 'Low Breeding Ground Risk',
        threatScenarioAr: 'احتمالية بؤر تكاثر منخفضة - الصيانة الدورية فعالة',
        timeToImpact: 'N/A',
        timeToImpactAr: 'غير متوقع',
        urgencyLevel: 'monitoring',
        riskProbability: 15,
        riskDriver: 'Maintenance Effectiveness',
        riskDriverValueAr: 'مؤشر فعالية الصيانة: ممتاز',
        atRiskAssets: ['Public Gardens', 'Plants'],
        atRiskAssetsAr: ['حدائق حي الشفا العامة', 'نباتات الزينة والأشجار'],
        populationAtRisk: 0,
        economicImpactAr: 'محدود جداً',
        nearestResponseUnit: 'Municipal Gardens Team',
        nearestResponseUnitAr: 'فريق صيانة الحدائق البلدية',
        unitDistance: '4.5km',
        unitETA: '12 mins',
        availableResourcesAr: ['١ فريق صيانة حدائق', 'مبيدات عضوية صديقة للبيئة'],
        aiRecommendation: 'Routine Monitoring',
        aiRecommendationAr: 'لا توجد توصيات عاجلة. الوضع مستقر بفضل برنامج الصيانة الدورية. نقترح الاستمرار في الجدول المعتاد.',
        recommendedActions: ['Continue maintenance', 'Seasonal monitoring'],
        recommendedActionsAr: ['مقترح: استمرار الصيانة الدورية', 'مقترح: مراقبة موسمية للأنماط'],
        confidenceScore: 96,
      },
      breedingGroundType: 'stagnant_water',
      breedingGroundTypeAr: 'مياه راكدة',
      detectedHotspots: 1,
      lastDroneInspection: 'قبل ٣ أيام',
      forecastData: [
        { time: 'Now', value: 12, predicted: false },
        { time: '+1d', value: 13, predicted: true },
        { time: '+2d', value: 14, predicted: true },
        { time: '+3d', value: 15, predicted: true },
        { time: '+5d', value: 15, predicted: true },
        { time: '+6d', value: 14, predicted: true },
        { time: '+7d', value: 13, predicted: true },
      ],
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [41.7065, 27.5005],
        [41.7125, 27.5015],
        [41.7175, 27.4985],
        [41.7185, 27.4935],
        [41.7145, 27.4905],
        [41.7085, 27.4895],
        [41.7045, 27.4930],
        [41.7045, 27.4975],
        [41.7065, 27.5005],
      ]],
    },
  },
];

// Combine all zones
export const allZones: GeoJSONFeature[] = [
  ...floodZones,
  ...fireZones,
  ...pestZones,
];

// Helper function to get zones by mission type
export const getZonesByMission = (mission: MissionType): GeoJSONFeature[] => {
  switch (mission) {
    case 'floods':
      return floodZones;
    case 'fires':
      return fireZones;
    case 'pests':
      return pestZones;
    default:
      return [];
  }
};

// Helper function to get zone by ID
export const getZoneById = (id: string): GeoJSONFeature | undefined => {
  return allZones.find(zone => zone.properties.id === id);
};

// Helper function to get zone by database ID
export const getZoneByDatabaseId = (databaseId: string): GeoJSONFeature | undefined => {
  return allZones.find(zone => zone.properties.databaseId === databaseId);
};

// Mission color mapping
export const missionColors: Record<MissionType, string> = {
  floods: '#00d4ff',
  fires: '#ff073a',
  pests: '#39ff14',
};

// Wind direction helper
export const getWindDirectionLabel = (degrees: number): { en: string; ar: string } => {
  const directions = [
    { en: 'N', ar: 'ش' },
    { en: 'NE', ar: 'ش.ش' },
    { en: 'E', ar: 'ش' },
    { en: 'SE', ar: 'ج.ش' },
    { en: 'S', ar: 'ج' },
    { en: 'SW', ar: 'ج.غ' },
    { en: 'W', ar: 'غ' },
    { en: 'NW', ar: 'ش.غ' },
  ];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};
