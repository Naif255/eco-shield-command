import React from 'react';
import { Button } from '@/components/ui/button';
import { missionColors } from '@/data/geoJsonData';
import type { MissionKey } from '@/styles/tokens';

interface ActionButtonsProps {
  mission: MissionKey;
}

interface ActionConfig {
  primary: {
    label: string;
    labelAr: string;
  };
  secondary: {
    label: string;
    labelAr: string;
  };
}

const missionActions: Record<MissionKey, ActionConfig> = {
  floods: {
    primary: { label: 'Deploy Emergency Team', labelAr: 'نشر فريق الطوارئ' },
    secondary: { label: 'Issue Evacuation', labelAr: 'إصدار أمر إخلاء' },
  },
  fires: {
    primary: { label: 'Dispatch Fire Units', labelAr: 'إرسال وحدات الإطفاء' },
    secondary: { label: 'Alert Residents', labelAr: 'تنبيه السكان' },
  },
  pests: {
    primary: { label: 'Schedule Inspection', labelAr: 'جدولة فحص' },
    secondary: { label: 'Deploy Pest Control', labelAr: 'نشر مكافحة الآفات' },
  },
};

const ActionButtons: React.FC<ActionButtonsProps> = ({ mission }) => {
  const color = missionColors[mission];
  const actions = missionActions[mission];

  return (
    <div className="space-y-3">
      <Button
        className="w-full h-11 font-semibold"
        style={{
          backgroundColor: `${color}20`,
          borderColor: color,
          color: color,
          border: `1px solid ${color}`,
        }}
      >
        {actions.primary.label}
        <span className="text-xs mx-2 opacity-50">|</span>
        <span className="arabic text-sm font-bold" dir="rtl">
          {actions.primary.labelAr}
        </span>
      </Button>
      <Button
        variant="outline"
        className="w-full h-11 font-semibold"
        style={{
          borderColor: `${color}50`,
          color: color,
        }}
      >
        {actions.secondary.label}
        <span className="text-xs mx-2 opacity-50">|</span>
        <span className="arabic text-sm font-bold" dir="rtl">
          {actions.secondary.labelAr}
        </span>
      </Button>
    </div>
  );
};

export default ActionButtons;
