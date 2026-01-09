'use strict';

import { formattingSettings } from 'powerbi-visuals-utils-formattingmodel';

import FormattingSettingsCard = formattingSettings.SimpleCard;
import FormattingSettingsSlice = formattingSettings.Slice;
import FormattingSettingsModel = formattingSettings.Model;

class TitleSettings extends FormattingSettingsCard {
  show = new formattingSettings.ToggleSwitch({
    name: 'show',
    displayName: 'Show Title',
    value: true,
  });

  text = new formattingSettings.TextInput({
    name: 'text',
    displayName: 'Title Text',
    placeholder: 'Enter custom title',
    value: 'Test title',
  });

  fontSize = new formattingSettings.NumUpDown({
    name: 'fontSize',
    displayName: 'Font Size',
    value: 16,
    options: {
      minValue: { value: 8, type: powerbi.visuals.ValidatorType.Min },
      maxValue: { value: 36, type: powerbi.visuals.ValidatorType.Max },
    },
  });

  fontFamily = new formattingSettings.FontPicker({
    name: 'fontFamily',
    displayName: 'Font Family',
    value: 'Segoe UI',
  });

  fontColor = new formattingSettings.ColorPicker({
    name: 'fontColor',
    displayName: 'Font Color',
    value: { value: '#1D1D1F' },
  });

  fontBold = new formattingSettings.ToggleSwitch({
    name: 'fontBold',
    displayName: 'Bold',
    value: true,
  });

  name: string = 'title';
  displayName: string = 'Title';
  slices: Array<FormattingSettingsSlice> = [];

  constructor() {
    super();

    this.slices = [
      this.show,
      this.text,
      this.fontSize,
      this.fontFamily,
      this.fontColor,
      this.fontBold,
    ];
  }
}

export class VisualFormattingSettingsModel extends FormattingSettingsModel {
  title = new TitleSettings();

  cards: Array<FormattingSettingsCard> = [this.title];
}
