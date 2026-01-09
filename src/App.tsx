// core
import * as React from 'react';
import { ThemeProvider } from 'styled-components';

// other
import { lightTheme } from './theme';
import { IAppProps } from './types';

export const App: React.FC<IAppProps> = (props) => {
  const { values, categories } = props.data;
  const { title } = props.settings;

  return (
    <ThemeProvider theme={lightTheme}>
      {title.show && (
        <h4
          style={{
            fontSize: title.fontSize,
            fontFamily: title.fontFamily,
            color: title.fontColor,
            fontWeight: title.fontBold ? 'bold' : 'normal',
          }}
        >
          {title.text}
        </h4>
      )}
      <div>
        <pre>{JSON.stringify({ values, categories }, null, 2)}</pre>
      </div>
    </ThemeProvider>
  );
};
