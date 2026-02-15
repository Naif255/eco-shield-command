import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Minimize2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { allZones, floodZones, fireZones, pestZones } from '@/data/geoJsonData';

interface EcoMindFABProps {
  accentColor: string;
  onCommand: (command: string) => string | null;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'مرحباً! أنا العقل البيئي، مساعدك الذكي لمركز عمليات حائل.\n\nHello! I\'m Eco-Mind, your AI assistant for Ha\'il Operations Center. I can help you:\n\n• View field reports and zone data\n• Control map layers\n• Get status updates\n\nHow can I assist you today?',
  },
];

const EcoMindFAB: React.FC<EcoMindFABProps> = ({ accentColor, onCommand }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    // Check if it's a command for layer control
    const commandResponse = onCommand(userMessage);
    if (commandResponse) {
      return `✓ ${commandResponse}`;
    }

    // Check for common queries
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('status') || lowerMessage.includes('الوضع') || lowerMessage.includes('overview')) {
      const totalZones = allZones.length;
      const criticalZones = allZones.filter(z => z.properties.riskLevel === 'critical').length;
      const highZones = allZones.filter(z => z.properties.riskLevel === 'high').length;

      return `📊 System Status Overview\n━━━━━━━━━━━━━━━━━━\n\n• Total Monitored Zones: ${totalZones}\n• Flood Zones: ${floodZones.length}\n• Fire Zones: ${fireZones.length}\n• Pest Zones: ${pestZones.length}\n\n⚠️ Critical Alerts: ${criticalZones}\n⚡ High Priority: ${highZones}\n\n━━━━━━━━━━━━━━━━━━\n📊 نظرة عامة على النظام\n\n• إجمالي المناطق المراقبة: ${totalZones}\n• مناطق الفيضانات: ${floodZones.length}\n• مناطق الحرائق: ${fireZones.length}\n• مناطق الآفات: ${pestZones.length}\n\nAll field reports are up to date.`;
    }

    if (lowerMessage.includes('flood') || lowerMessage.includes('سيول') || lowerMessage.includes('water') || lowerMessage.includes('فيضان')) {
      const criticalFlood = floodZones.find(z => z.properties.riskLevel === 'critical');
      const floodReport = floodZones.map(z => {
        const props = z.properties;
        const risk = props.riskLevel.toUpperCase();
        return `• ${props.name}: ${risk}\n  Level: ${props.predictedWaterLevel}cm | Rain: ${props.rainfallRate}mm/h`;
      }).join('\n\n');

      return `🌊 Flood Field Reports\n━━━━━━━━━━━━━━━━━━\n\n${floodReport}\n\n━━━━━━━━━━━━━━━━━━\nتقارير الفيضانات الميدانية\n\n${criticalFlood ? `⚠️ تنبيه: ${criticalFlood.properties.nameAr} في حالة حرجة` : 'الوضع مستقر'}\n\nClick on any flood zone for detailed report.`;
    }

    if (lowerMessage.includes('fire') || lowerMessage.includes('حريق') || lowerMessage.includes('حرائق') || lowerMessage.includes('temperature')) {
      const fireReport = fireZones.map(z => {
        const props = z.properties;
        const risk = props.riskLevel.toUpperCase();
        return `• ${props.name}: ${risk}\n  Temp: ${props.temperature} | Wind: ${props.windSpeed} | Humidity: ${props.humidity}`;
      }).join('\n\n');

      return `🔥 Fire Risk Field Reports\n━━━━━━━━━━━━━━━━━━\n\n${fireReport}\n\n━━━━━━━━━━━━━━━━━━\nتقارير مخاطر الحرائق الميدانية\n\n⚠️ Extreme conditions in mountainous areas.\n⚠️ ظروف قاسية في المناطق الجبلية.`;
    }

    if (lowerMessage.includes('pest') || lowerMessage.includes('آفات') || lowerMessage.includes('infestation') || lowerMessage.includes('inspection')) {
      const totalCases = pestZones.reduce((sum, z) => sum + (z.properties.activeCases || 0), 0);
      const totalBuildings = pestZones.reduce((sum, z) => sum + (z.properties.affectedBuildings || 0), 0);

      const pestReport = pestZones.map(z => {
        const props = z.properties;
        const risk = props.riskLevel.toUpperCase();
        return `• ${props.name}: ${risk}\n  Cases: ${props.activeCases} | Buildings: ${props.affectedBuildings}\n  Last Inspection: ${props.lastFieldInspection}`;
      }).join('\n\n');

      return `🐛 Pest Control Field Reports\n━━━━━━━━━━━━━━━━━━\n\nTotal Active Cases: ${totalCases}\nAffected Buildings: ${totalBuildings}\n\n${pestReport}\n\n━━━━━━━━━━━━━━━━━━\nتقارير مكافحة الآفات الميدانية\n\nإجمالي الحالات النشطة: ${totalCases}\nالمباني المتضررة: ${totalBuildings}`;
    }

    if (lowerMessage.includes('help') || lowerMessage.includes('مساعدة') || lowerMessage.includes('commands') || lowerMessage.includes('أوامر')) {
      return `📖 Available Commands\n━━━━━━━━━━━━━━━━━━\n\nLayer Control:\n• "Show/Hide flood zones"\n• "Show/Hide fire zones"\n• "Show/Hide pest zones"\n• "Show all" / "Hide all"\n\nData Queries:\n• "Status" - System overview\n• "Flood report" - Flood conditions\n• "Fire report" - Fire risk data\n• "Pest report" - Pest control data\n\n━━━━━━━━━━━━━━━━━━\nالأوامر المتاحة\n\n• "أظهر/أخفِ السيول"\n• "أظهر/أخفِ الحرائق"\n• "أظهر/أخفِ الآفات"\n• "الوضع" - نظرة عامة`;
    }

    if (lowerMessage.includes('coordinates') || lowerMessage.includes('location') || lowerMessage.includes('موقع')) {
      return `📍 Ha\'il Command Center\n━━━━━━━━━━━━━━━━━━\n\nLocation: Ha\'il, Saudi Arabia\nCenter Coordinates: 27.5219°N, 41.6965°E\n\nZone Coverage:\n• Northern Boundary: 27.56°N\n• Southern Boundary: 27.48°N\n• Eastern Boundary: 41.75°E\n• Western Boundary: 41.66°E\n\n━━━━━━━━━━━━━━━━━━\nمركز قيادة حائل\n\nالموقع: حائل، المملكة العربية السعودية`;
    }

    // Default response
    return `I understand you\'re asking about "${userMessage}". \n\nFor specific information, try:\n• "status" for system overview\n• "flood/fire/pest report" for field data\n• "help" for available commands\n\nOr click on any map zone to view its detailed field report.\n\n━━━━━━━━━━━━━━━━━━\nللحصول على معلومات محددة، جرب:\n• "الوضع" لنظرة عامة\n• "تقرير السيول/الحرائق/الآفات"\n• "مساعدة" للأوامر المتاحة`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const response = generateResponse(userMessage.content);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 600);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* FAB Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            className="fixed bottom-6 right-6 z-[1002] w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: 'rgba(15, 23, 42, 0.9)',
              backdropFilter: 'blur(16px)',
              border: `2px solid ${accentColor}60`,
              boxShadow: `0 0 30px ${accentColor}30, 0 8px 32px rgba(0,0,0,0.4)`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05, boxShadow: `0 0 40px ${accentColor}50, 0 8px 32px rgba(0,0,0,0.4)` }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
          >
            <Bot className="w-6 h-6" style={{ color: accentColor }} />
            {/* Pulse ring */}
            <motion.span
              className="absolute inset-0 rounded-2xl"
              style={{ border: `2px solid ${accentColor}` }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            {/* AI Indicator */}
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
              style={{ backgroundColor: accentColor }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Sparkles className="w-2.5 h-2.5 text-white" />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-6 right-6 z-[1002] w-[360px] sm:w-[400px] h-[520px] rounded-2xl flex flex-col overflow-hidden"
            style={{
              background: 'rgba(15, 23, 42, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: `0 0 40px ${accentColor}20, 0 20px 60px rgba(0,0,0,0.5)`,
            }}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div
              className="p-4 flex items-center justify-between"
              style={{
                background: `linear-gradient(135deg, ${accentColor}15, transparent)`,
                borderBottom: `1px solid ${accentColor}20`,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${accentColor}20` }}
                >
                  <Bot className="w-5 h-5" style={{ color: accentColor }} />
                </div>
                <div>
                  <h3 className="font-bold text-sm" style={{ color: accentColor }}>
                    Eco-Mind AI
                  </h3>
                  <p className="text-xs text-muted-foreground arabic font-bold" dir="rtl">
                    العقل البيئي
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 rounded-lg hover:bg-white/10"
              >
                <Minimize2 className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div
                      className={`max-w-[90%] p-3 rounded-xl text-sm whitespace-pre-wrap leading-relaxed ${
                        message.role === 'user'
                          ? 'rounded-br-sm'
                          : 'rounded-bl-sm bg-white/5 border border-border/20'
                      }`}
                      style={
                        message.role === 'user'
                          ? {
                              background: `linear-gradient(135deg, ${accentColor}30, ${accentColor}15)`,
                              border: `1px solid ${accentColor}40`,
                            }
                          : {}
                      }
                    >
                      {message.content}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div
                    className="flex justify-start"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="bg-white/5 border border-border/20 p-3 rounded-xl rounded-bl-sm">
                      <div className="flex gap-1.5">
                        <motion.span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: accentColor }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                        />
                        <motion.span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: accentColor }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                        />
                        <motion.span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: accentColor }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div
              className="p-4"
              style={{ borderTop: `1px solid ${accentColor}15` }}
            >
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about conditions... | اسأل عن الأوضاع..."
                  className="flex-1 bg-white/5 border border-border/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-white/20 transition-colors placeholder:text-muted-foreground/50"
                />
                <Button
                  size="icon"
                  className="rounded-xl shrink-0 h-10 w-10"
                  style={{
                    backgroundColor: input.trim() ? accentColor : `${accentColor}30`,
                    transition: 'all 0.2s ease',
                  }}
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EcoMindFAB;
