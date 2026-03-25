// src/components/Icon.js
import React from 'react';
import { Text } from 'react-native';

const Icon = ({ name, size = 24, color = '#000' }) => {
  // Emoji mapping for all icons used in the app
  const icons = {
    // Navigation & Tabs
    'dashboard': '📊',
    'people': '👥',
    'person': '👤',
    'event': '📅',
    'overview': '📊',
    'doctors': '👨‍⚕️',
    'patients': '👤',
    'appointments': '📅',
    
    // Actions
    'add': '➕',
    'edit': '✏️',
    'delete': '🗑️',
    'save': '💾',
    'cancel': '❌',
    'close': '❌',
    'filter-list': '🔍',
    'search': '🔍',
    'refresh': '🔄',
    
    // Medical
    'local-hospital': '🏥',
    'medical-services': '🏥',
    'local-pharmacy': '💊',
    'ambulance': '🚑',
    'favorite': '❤️',
    'psychology': '🧠',
    'child-care': '👶',
    'health-and-safety': '🩺',
    
    // Communication
    'chat': '💬',
    'email': '📧',
    'phone': '📞',
    'notifications': '🔔',
    'support-agent': '💁',
    'info-outline': 'ℹ️',
    
    // Finance
    'account-balance-wallet': '💰',
    'payment': '💳',
    'assessment': '📈',
    'trending-up': '📈',
    
    // Users
    'person-add': '👤➕',
    'assignment-ind': '📋',
    'account-circle': '👤',
    'star': '⭐',
    'users': '👥',
    
    // Time
    'access-time': '⏰',
    'schedule': '📅',
    'calendar-today': '📅',
    
    // Forms
    'post-add': '📝',
    'description': '📄',
    'note': '📝',
    
    // Arrows
    'arrow-forward': '→',
    'arrow-back': '←',
    'chevron-right': '›',
    'chevron-left': '‹',
    
    // Status
    'check-circle': '✅',
    'error': '❌',
    'warning': '⚠️',
    'info': 'ℹ️',
    
    // Security
    'lock': '🔒',
    'lock-open': '🔓',
    'visibility': '👁️',
    'visibility-off': '👁️‍🗨️',
    
    // Social
    'facebook': '📘',
    'twitter': '🐦',
    'instagram': '📷',
    'linkedin': '💼',
  };

  return (
    <Text style={{ fontSize: size, color }}>
      {icons[name] || '•'}
    </Text>
  );
};

export default Icon;