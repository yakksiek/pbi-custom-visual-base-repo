import powerbi from 'powerbi-visuals-api';
import { FormattingSettingsService } from 'powerbi-visuals-utils-formattingmodel';
import { VisualFormattingSettingsModel } from '../settings';

export class VisualSettingsService extends FormattingSettingsService {
  getSettings(dataViews: powerbi.DataView[]): VisualFormattingSettingsModel {
    return this.populateFormattingSettingsModel(
      VisualFormattingSettingsModel,
      dataViews?.[0]
    );
  }
  getConditionalColor(
    dataView: powerbi.DataView | undefined,
    objectName: string,
    propertyName: string,
    defaultColor: string
  ): string {
    if (!dataView?.metadata?.objects) {
      return defaultColor;
    }
    const objects = dataView.metadata.objects;
    const object = objects[objectName];
    if (!object || !object[propertyName]) {
      return defaultColor;
    }
    const property = object[propertyName];
    if (typeof property === 'object' && 'solid' in property) {
      return (
        (property as { solid: { color: string } }).solid.color || defaultColor
      );
    }
    return defaultColor;
  }
}
