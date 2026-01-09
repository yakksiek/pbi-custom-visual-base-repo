import { getDisplayName } from '../services/LocationService';

export const useLocalization = () => {
  return {
    t: getDisplayName,
  };
};
