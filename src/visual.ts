'use strict';
import powerbi from 'powerbi-visuals-api';
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisual = powerbi.extensibility.visual.IVisual;
import * as React from 'react';
import * as ReactDOM from 'react-dom';

// components
import { App } from './App';

// services
import { initializeLocalization, VisualSettingsService } from './services';
import { IAppProps, IVisualData, IVisualSettings } from './types';
import { getCategoryDataByRole, getMeasureData } from './utils';
import { VisualFormattingSettingsModel } from './settings';

export class Visual implements IVisual {
  private target: HTMLElement;
  private rootDiv: HTMLElement;
  private dataView: powerbi.DataView | undefined;
  private formattingSettingsService: VisualSettingsService;
  private formattingSettings: VisualFormattingSettingsModel;

  constructor(options?: VisualConstructorOptions) {
    if (!options) {
      throw new Error('VisualConstructorOptions is required');
    }

    this.target = options.element;

    this.formattingSettingsService = new VisualSettingsService();
    this.formattingSettings = new VisualFormattingSettingsModel();

    const localizationManager = options.host.createLocalizationManager();
    initializeLocalization(localizationManager);

    this.rootDiv = document.createElement('div');
    this.target.appendChild(this.rootDiv);

    this.rootDiv = document.createElement('div');
    this.rootDiv.style.height = '100%';
    this.rootDiv.style.width = '100%';
    this.rootDiv.style.padding = '1px';
    this.rootDiv.style.boxSizing = 'border-box';
    this.target.appendChild(this.rootDiv);
  }

  public update(options: VisualUpdateOptions) {
    if (!options.dataViews || !options.dataViews?.[0]) {
      this.clear();
      return;
    }

    this.formattingSettings = this.formattingSettingsService.getSettings(
      options.dataViews
    );

    const dataView = options.dataViews?.[0];
    this.dataView = dataView;

    const data = this.extractData(options);
    const settings = this.extractSettings();

    this.renderVisual({ data, settings });
  }

  private extractData(options: VisualUpdateOptions): IVisualData {
    const dataView = options.dataViews?.[0];
    const categorical = dataView?.categorical;

    const categoryData = getCategoryDataByRole(categorical, 'category');
    const measureData = getMeasureData(categorical, 'values');

    return {
      categories: categoryData.values,
      values: measureData.values,
    };
  }

  private extractSettings(): IVisualSettings {
    return {
      title: {
        show: this.formattingSettings.title.show.value,
        text: this.formattingSettings.title.text.value,
        fontSize: this.formattingSettings.title.fontSize.value,
        fontFamily: this.formattingSettings.title.fontFamily.value,
        fontColor: this.formattingSettings.title.fontColor.value.value,
        fontBold: this.formattingSettings.title.fontBold.value,
      },
    };
  }

  public getFormattingModel(): powerbi.visuals.FormattingModel {
    return this.formattingSettingsService.buildFormattingModel(
      this.formattingSettings
    );
  }

  private renderVisual(props: IAppProps) {
    ReactDOM.render(React.createElement(App, props), this.rootDiv);
  }

  private clear(): void {
    const emptyData: IVisualData = {
      categories: [],
      values: [],
    };

    const settings = this.extractSettings();

    this.renderVisual({ data: emptyData, settings });
  }

  public destroy(): void {
    ReactDOM.unmountComponentAtNode(this.rootDiv);
  }
}
