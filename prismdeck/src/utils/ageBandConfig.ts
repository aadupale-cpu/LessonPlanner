import { AgeBand, AgeBandLabels } from '../types/deck';

export const ageBandConfig = {
  early_years: {
    label: 'Early Years',
    fontSize: '1rem',
    lineHeight: '1.5',
    spacing: '0.75rem',
    cardPadding: '1rem',
  },
  primary: {
    label: 'Primary',
    fontSize: '0.875rem',
    lineHeight: '1.4',
    spacing: '0.875rem',
    cardPadding: '1.25rem',
  },
  secondary: {
    label: 'Secondary',
    fontSize: '0.75rem',
    lineHeight: '1.3',
    spacing: '1rem',
    cardPadding: '1.5rem',
  },
  tertiary: {
    label: 'Tertiary',
    fontSize: '0.625rem',
    lineHeight: '1.2',
    spacing: '1.125rem',
    cardPadding: '1.75rem',
  },
};

export const getAgeBandConfig = (band: AgeBand) => ageBandConfig[band];

export default ageBandConfig;