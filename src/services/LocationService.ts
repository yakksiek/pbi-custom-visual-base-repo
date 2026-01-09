import powerbi from 'powerbi-visuals-api';
import ILocalizationManager = powerbi.extensibility.ILocalizationManager;

let localizationManager: ILocalizationManager | null = null;

export const initializeLocalization = (manager: ILocalizationManager): void => {
  localizationManager = manager;
};

export const getDisplayName = (key: string): string => {
  if (localizationManager) {
    return localizationManager.getDisplayName(key);
  }

  console.warn(`Localization not initialized, returning key: ${key}`);
  return key;
};
