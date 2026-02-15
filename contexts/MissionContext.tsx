import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { missionColors, missionLabels, type MissionKey, type MissionColor } from '@/styles/tokens';

export type MissionType = MissionKey | null;

interface MissionConfig {
  color: string;
  colorHex: string;
  label: { en: string; ar: string };
  colorData: MissionColor;
}

interface MissionContextType {
  selectedMission: MissionType;
  setSelectedMission: (mission: MissionType) => void;
  getMissionColor: () => string;
  getMissionColorHex: () => string;
  getMissionLabel: () => { en: string; ar: string };
  /** Get all mission data in one call - reduces re-renders */
  getMissionConfig: () => MissionConfig;
}

const MissionContext = createContext<MissionContextType | undefined>(undefined);

export const MissionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedMission, setSelectedMission] = useState<MissionType>(null);

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => {
    const getMissionColor = (): string => {
      if (!selectedMission) return missionColors.floods.hsl;
      return missionColors[selectedMission].hsl;
    };

    const getMissionColorHex = (): string => {
      if (!selectedMission) return missionColors.floods.hex;
      return missionColors[selectedMission].hex;
    };

    const getMissionLabel = (): { en: string; ar: string } => {
      if (!selectedMission) return { en: 'Select Mission', ar: 'اختر المهمة' };
      return missionLabels[selectedMission];
    };

    const getMissionConfig = (): MissionConfig => {
      const mission = selectedMission || 'floods';
      const colorData = missionColors[mission];
      return {
        color: colorData.hsl,
        colorHex: colorData.hex,
        label: selectedMission ? missionLabels[mission] : { en: 'Select Mission', ar: 'اختر المهمة' },
        colorData,
      };
    };

    return {
      selectedMission,
      setSelectedMission,
      getMissionColor,
      getMissionColorHex,
      getMissionLabel,
      getMissionConfig,
    };
  }, [selectedMission]);

  return (
    <MissionContext.Provider value={contextValue}>
      {children}
    </MissionContext.Provider>
  );
};

export const useMission = () => {
  const context = useContext(MissionContext);
  if (context === undefined) {
    throw new Error('useMission must be used within a MissionProvider');
  }
  return context;
};
