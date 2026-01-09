import powerbi from 'powerbi-visuals-api';
import DataViewValueColumn = powerbi.DataViewValueColumn;
import DataViewCategoryColumn = powerbi.DataViewCategoryColumn;

export interface IVisualData {
  values: number[];
  categories: string[];
}

export interface IVisualSettings {
  title: ITitleSettings;
}

export interface IAppProps {
  data: IVisualData;
  settings: IVisualSettings;
}

export interface ICategoryData {
  values: string[];
  displayName: string;
  format: string | null;
  column: DataViewCategoryColumn | undefined;
}

export interface IMeasureData {
  values: number[];
  displayName: string;
  format: string | null;
  column: DataViewValueColumn | undefined;
  highlights?: (number | null)[];
}

export interface ITitleSettings {
  show: boolean;
  text: string;
  fontSize: number;
  fontFamily: string;
  fontColor: string;
  fontBold: boolean;
}
