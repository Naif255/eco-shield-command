/// <reference types="vite/client" />

// Chatbase Widget API
interface Window {
  chatbase?: (command: 'open' | 'close' | 'toggle') => void;
}
