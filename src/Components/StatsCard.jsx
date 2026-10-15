import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const COLOR_MAP = {
  purple: {
    bg: 'linear-gradient(135deg, #FAF5FF 0%, #F3E8FF 100%)',
    border: 'rgba(216, 180, 254, 0.6)',
    iconBg: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)',
    iconColor: '#FFFFFF',
    textHighlight: '#7C3AED',
    shadow: 'rgba(139, 92, 246, 0.2)',
  },
  pink: {
    bg: 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)',
    border: 'rgba(244, 114, 182, 0.4)',
    iconBg: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
    iconColor: '#FFFFFF',
    textHighlight: '#DB2777',
    shadow: 'rgba(236, 72, 153, 0.2)',
  },
  blue: {
    bg: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
    border: 'rgba(147, 197, 253, 0.5)',
    iconBg: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
    iconColor: '#FFFFFF',
    textHighlight: '#2563EB',
    shadow: 'rgba(59, 130, 246, 0.2)',
  },
  peach: {
    bg: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)',
    border: 'rgba(253, 186, 116, 0.5)',
    iconBg: 'linear-gradient(135deg, #FB923C 0%, #FDBA74 100%)',
    iconColor: '#FFFFFF',
    textHighlight: '#EA580C',
    shadow: 'rgba(251, 146, 60, 0.2)',
  },
  mint: {
    bg: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
    border: 'rgba(110, 231, 183, 0.5)',
    iconBg: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
    iconColor: '#FFFFFF',
    textHighlight: '#059669',
    shadow: 'rgba(16, 185, 129, 0.2)',
  },
};

const StatsCard = ({ title, value, subtitle, icon, color = 'purple', trend }) => {
  const scheme = COLOR_MAP[color] || COLOR_MAP.purple;

  return (
    <Card
      sx={{
        background: scheme.bg,
        border: `1px solid ${scheme.border}`,
        borderRadius: '20px',
        boxShadow: `0 8px 24px -4px ${scheme.shadow}`,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: `0 16px 32px -4px ${scheme.shadow}`,
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, sm: 3 }, '&:last-child': { pb: { xs: 2.5, sm: 3 } } }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                color: '#64748B',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                fontSize: '0.75rem',
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: '#1E293B',
                mt: 0.5,
                fontSize: { xs: '1.75rem', sm: '2.1rem' },
                lineHeight: 1.1,
              }}
            >
              {value}
            </Typography>
          </Box>

          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: '16px',
              background: scheme.iconBg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: scheme.iconColor,
              boxShadow: `0 8px 20px -2px ${scheme.shadow}`,
              flexShrink: 0,
            }}
          >
            {icon}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
          <Typography
            variant="body2"
            sx={{
              color: '#64748B',
              fontSize: '0.82rem',
              fontWeight: 500,
            }}
          >
            {subtitle}
          </Typography>

          {trend && (
            <Box
              sx={{
                px: 1.2,
                py: 0.3,
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: scheme.textHighlight,
                boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
              }}
            >
              {trend}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatsCard;