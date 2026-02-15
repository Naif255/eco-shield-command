// Mock alerts data for the dashboard

export interface Alert {
  id: string;
  type: 'floods' | 'fires' | 'pests';
  icon: string;
  title: string;
  titleAr: string;
  location: string;
  locationAr: string;
  time: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'floods',
    icon: '⚠️',
    title: 'Flood Warning',
    titleAr: 'تحذير سيول',
    location: 'Wadi Al-Adair',
    locationAr: 'وادي الأديرع',
    time: '2 minutes ago',
    severity: 'critical',
  },
  {
    id: '2',
    type: 'fires',
    icon: '🔥',
    title: 'Fire Alert',
    titleAr: 'تنبيه حريق',
    location: 'Aja Mountains',
    locationAr: 'جبال أجا',
    time: '15 minutes ago',
    severity: 'high',
  },
  {
    id: '3',
    type: 'pests',
    icon: '🦟',
    title: 'Pest Report',
    titleAr: 'بلاغ آفات',
    location: 'Al-Naqrah District',
    locationAr: 'حي النقرة',
    time: '32 minutes ago',
    severity: 'medium',
  },
  {
    id: '4',
    type: 'floods',
    icon: '🌊',
    title: 'Water Level Rising',
    titleAr: 'ارتفاع منسوب المياه',
    location: 'Northern Wadi',
    locationAr: 'الوادي الشمالي',
    time: '1 hour ago',
    severity: 'high',
  },
  {
    id: '5',
    type: 'fires',
    icon: '🚨',
    title: 'Temperature Spike',
    titleAr: 'ارتفاع حاد في الحرارة',
    location: 'Aja Mountains West',
    locationAr: 'جبال أجا الغربية',
    time: '1.5 hours ago',
    severity: 'critical',
  },
  {
    id: '6',
    type: 'pests',
    icon: '📍',
    title: 'New Infestation',
    titleAr: 'إصابة جديدة',
    location: 'Al-Salam District',
    locationAr: 'حي السلام',
    time: '2 hours ago',
    severity: 'medium',
  },
  {
    id: '7',
    type: 'floods',
    icon: '💧',
    title: 'Dam Overflow Risk',
    titleAr: 'خطر فيضان السد',
    location: 'Central Reservoir',
    locationAr: 'الخزان المركزي',
    time: '3 hours ago',
    severity: 'high',
  },
  {
    id: '8',
    type: 'pests',
    icon: '🔍',
    title: 'Inspection Required',
    titleAr: 'فحص مطلوب',
    location: 'Al-Muntazah District',
    locationAr: 'حي المنتزه',
    time: '4 hours ago',
    severity: 'low',
  },
];

export const getAlertsByType = (type: 'floods' | 'fires' | 'pests') => {
  return mockAlerts.filter((alert) => alert.type === type);
};

export const getAlertColor = (type: 'floods' | 'fires' | 'pests'): string => {
  const colors = {
    floods: 'hsl(197, 100%, 50%)',
    fires: 'hsl(348, 100%, 51%)',
    pests: 'hsl(105, 100%, 62%)',
  };
  return colors[type];
};

export const getSeverityColor = (severity: Alert['severity']): string => {
  const colors = {
    critical: '#ff073a',
    high: '#ff6b35',
    medium: '#ffc107',
    low: '#39ff14',
  };
  return colors[severity];
};
