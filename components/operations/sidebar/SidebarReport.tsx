import React from 'react';
import { motion } from 'framer-motion';
import {
  X,
  AlertTriangle,
  Clock,
  Users,
  Building2,
  Truck,
  MapPin,
  Brain,
  ChevronRight,
  Shield,
  Zap,
  CheckCircle2,
  TrendingUp,
  Gauge,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ZoneProperties, missionColors } from '@/data/geoJsonData';

interface SidebarReportProps {
  zone: ZoneProperties;
  onClose: () => void;
}

// Urgency level styling
const urgencyStyles = {
  immediate: {
    bg: 'bg-red-500/20',
    border: 'border-red-500/50',
    text: 'text-red-400',
    pulse: true,
    label: 'IMMEDIATE',
    labelAr: 'فوري',
  },
  urgent: {
    bg: 'bg-orange-500/20',
    border: 'border-orange-500/50',
    text: 'text-orange-400',
    pulse: true,
    label: 'URGENT',
    labelAr: 'عاجل',
  },
  elevated: {
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500/50',
    text: 'text-yellow-400',
    pulse: false,
    label: 'ELEVATED',
    labelAr: 'مرتفع',
  },
  monitoring: {
    bg: 'bg-green-500/20',
    border: 'border-green-500/50',
    text: 'text-green-400',
    pulse: false,
    label: 'MONITORING',
    labelAr: 'مراقبة',
  },
};

const SidebarReport: React.FC<SidebarReportProps> = ({ zone, onClose }) => {
  const missionColor = missionColors[zone.mission];
  const intel = zone.intelligence;
  const urgency = urgencyStyles[intel.urgencyLevel];

  return (
    <div className="p-4">
      {/* Header with Close */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-4 h-4" style={{ color: missionColor }} />
            <span className="text-xs font-mono text-muted-foreground">{zone.databaseId}</span>
          </div>
          {/* Location shows Arabic name as primary (data value) */}
          <h2 className="text-base font-bold leading-tight arabic" dir="rtl">
            {zone.nameAr}
          </h2>
          <p className="text-xs text-muted-foreground">
            {zone.name}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="shrink-0 h-8 w-8 rounded-lg hover:bg-white/10"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* ============================================ */}
      {/* SECTION 1: EXECUTIVE SUMMARY (THREAT SCENARIO) */}
      {/* ============================================ */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`relative rounded-xl p-4 mb-3 border ${urgency.bg} ${urgency.border}`}
      >
        {/* Urgency Badge + Risk Probability */}
        <div className="flex items-center justify-between mb-3">
          <motion.div
            className={`flex items-center gap-2 px-3 py-1 rounded-full ${urgency.bg} border ${urgency.border}`}
            animate={urgency.pulse ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <AlertTriangle className={`w-4 h-4 ${urgency.text}`} />
            <span className={`text-xs font-bold tracking-wider ${urgency.text}`}>
              {urgency.label} | <span className="arabic">{urgency.labelAr}</span>
            </span>
          </motion.div>
          {/* Risk Probability Badge */}
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/30">
            <Gauge className="w-3 h-3" style={{ color: missionColor }} />
            <span className="text-xs font-bold" style={{ color: missionColor }}>
              {intel.riskProbability}%
            </span>
          </div>
        </div>

        {/* Threat Scenario - English label, Arabic value */}
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Threat Scenario</p>
        <p className="text-base font-bold arabic text-white leading-tight mb-3" dir="rtl">
          {intel.threatScenarioAr}
        </p>

        {/* Risk Driver - English label, Arabic value */}
        <div className="p-2 rounded-lg bg-black/20 mb-3">
          <p className="text-xs text-muted-foreground mb-1">{intel.riskDriver}</p>
          <p className="text-sm arabic font-semibold" style={{ color: missionColor }} dir="rtl">
            {intel.riskDriverValueAr}
          </p>
        </div>

        {/* Time to Impact - Large Display */}
        {intel.timeToImpact !== 'N/A' && (
          <motion.div
            className="flex items-center gap-3 p-3 rounded-lg bg-black/30"
            animate={urgency.pulse ? { borderColor: ['rgba(239,68,68,0.3)', 'rgba(239,68,68,0.6)', 'rgba(239,68,68,0.3)'] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ border: '1px solid rgba(239,68,68,0.3)' }}
          >
            <Clock className={`w-6 h-6 ${urgency.text}`} />
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Time to Critical Impact</p>
              <p className={`text-xl font-bold arabic ${urgency.text}`} dir="rtl">
                {intel.timeToImpactAr}
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* ============================================ */}
      {/* SECTION 2: IMPACT ANALYSIS */}
      {/* ============================================ */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl p-4 mb-3 border border-border/30 bg-white/[0.02]"
      >
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-4 h-4" style={{ color: missionColor }} />
          <h4 className="text-sm font-bold uppercase tracking-wider">Impact Analysis</h4>
        </div>

        {/* Population at Risk */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-black/20 mb-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-white/70" />
            <p className="text-xs text-muted-foreground">Population at Risk</p>
          </div>
          <p className="text-2xl font-bold" style={{ color: missionColor }}>
            {intel.populationAtRisk.toLocaleString('ar-SA')}
          </p>
        </div>

        {/* At-Risk Assets - English label, Arabic values */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground uppercase tracking-wider">At-Risk Assets</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {intel.atRiskAssetsAr.slice(0, 4).map((asset, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 arabic"
                dir="rtl"
              >
                {asset}
              </span>
            ))}
          </div>
        </div>

        {/* Economic Impact - English label, Arabic value */}
        {intel.economicImpactAr && (
          <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-black/10">
            <span className="text-muted-foreground">Estimated Economic Impact</span>
            <span className="font-bold text-amber-400 arabic" dir="rtl">{intel.economicImpactAr}</span>
          </div>
        )}
      </motion.div>

      {/* ============================================ */}
      {/* SECTION 3: RESOURCE READINESS */}
      {/* ============================================ */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl p-4 mb-3 border border-border/30 bg-white/[0.02]"
      >
        <div className="flex items-center gap-2 mb-3">
          <Truck className="w-4 h-4" style={{ color: missionColor }} />
          <h4 className="text-sm font-bold uppercase tracking-wider">Resource Readiness</h4>
        </div>

        {/* Nearest Response Unit - English label, Arabic value */}
        <div className="p-3 rounded-lg bg-black/20 mb-3">
          <p className="text-xs text-muted-foreground mb-1">Nearest Response Unit</p>
          <p className="font-semibold text-white arabic" dir="rtl">{intel.nearestResponseUnitAr}</p>
          <div className="flex items-center gap-4 mt-2 text-sm">
            <span className="text-muted-foreground">
              <span className="font-bold" style={{ color: missionColor }}>{intel.unitDistance}</span> away
            </span>
            <span className="text-muted-foreground">
              ETA: <span className="font-bold text-green-400">{intel.unitETA}</span>
            </span>
          </div>
        </div>

        {/* Resource Gap Warning - English label, Arabic value */}
        {intel.resourceGapAr && (
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 mb-3">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-amber-400" />
              <p className="text-xs font-bold text-amber-400 uppercase">{intel.resourceGap}</p>
            </div>
            <p className="text-sm text-white arabic" dir="rtl">{intel.resourceGapAr}</p>
          </div>
        )}

        {/* Available Resources - English label, Arabic values */}
        <div>
          <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Available Resources</p>
          <div className="space-y-1">
            {intel.availableResourcesAr.map((resource, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-3 h-3 text-green-500" />
                <span className="text-white/80 arabic" dir="rtl">{resource}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ============================================ */}
      {/* SECTION 4: AI STRATEGIC RECOMMENDATION */}
      {/* ============================================ */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl overflow-hidden mb-3"
        style={{
          border: `2px solid ${missionColor}`,
          boxShadow: `0 0 20px ${missionColor}30, 0 0 40px ${missionColor}15`,
        }}
      >
        {/* Header - English label */}
        <div
          className="px-4 py-3 flex items-center gap-2"
          style={{ backgroundColor: `${missionColor}20` }}
        >
          <Brain className="w-5 h-5" style={{ color: missionColor }} />
          <h4 className="text-sm font-bold uppercase tracking-wider" style={{ color: missionColor }}>
            AI Strategic Recommendation
          </h4>
        </div>

        {/* Recommendation Content - Arabic value (soft proposal) */}
        <div className="p-4 bg-black/30">
          <p className="text-sm text-white font-medium leading-relaxed mb-4 arabic" dir="rtl">
            {intel.aiRecommendationAr}
          </p>

          {/* Recommended Actions - Arabic values (proposals) */}
          <div className="space-y-2 mb-4">
            {intel.recommendedActionsAr.map((action, i) => (
              <div
                key={i}
                className="flex items-center gap-2 p-2 rounded-lg bg-white/5"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  style={{ backgroundColor: `${missionColor}30`, color: missionColor }}
                >
                  {i + 1}
                </div>
                <span className="text-sm text-white arabic flex-1" dir="rtl">{action}</span>
              </div>
            ))}
          </div>

          {/* Confidence Score - English label */}
          <div className="flex items-center justify-between text-xs mb-4">
            <span className="text-muted-foreground">AI Confidence</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: missionColor }}
                  initial={{ width: 0 }}
                  animate={{ width: `${intel.confidenceScore}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
              <span className="font-bold" style={{ color: missionColor }}>
                {intel.confidenceScore}%
              </span>
            </div>
          </div>

          {/* Execute Action Button */}
          <motion.button
            className="w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all"
            style={{
              backgroundColor: missionColor,
              boxShadow: `0 4px 20px ${missionColor}50`,
            }}
            whileHover={{ scale: 1.02, boxShadow: `0 6px 30px ${missionColor}70` }}
            whileTap={{ scale: 0.98 }}
          >
            <span>APPROVE RECOMMENDATION</span>
            <span className="arabic text-sm">| الموافقة</span>
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>

      {/* Secondary Actions */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          className="flex-1 h-10 text-xs"
          style={{ borderColor: `${missionColor}50`, color: missionColor }}
        >
          Request Backup
        </Button>
        <Button
          variant="outline"
          className="flex-1 h-10 text-xs"
          style={{ borderColor: `${missionColor}50`, color: missionColor }}
        >
          View Forecast
        </Button>
      </div>
    </div>
  );
};

export default SidebarReport;
