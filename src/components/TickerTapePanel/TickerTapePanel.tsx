import {
  DisplayValue,
  FieldSparkline,
  getFieldDisplayValues,
  GrafanaTheme2,
  PanelProps,
} from '@grafana/data';
import {
  BigValue,
  BigValueColorMode,
  BigValueGraphMode,
  BigValueJustifyMode,
  BigValueTextMode,
  useTheme2,
} from '@grafana/ui';
import React from 'react';

import { Slideshow } from '../../components/Slider/Slideshow';
import { PanelOptions } from '../../types';

interface TickerTapePanelProps extends PanelProps<PanelOptions> {}

export const TickerTapePanel = ({
  data,
  width,
  height,
  options,
  replaceVariables,
  fieldConfig,
  timeZone,
}: TickerTapePanelProps) => {
  const {
    alignment,
    autoPlayControl,
    direction,
    gap,
    intervalControl,
    itemAmount,
    pauseOnHover,
    startFrom,
    transitionDuration,
  } = options;
  const theme = useTheme2();
  const frame = data.series;

  const fieldDisplayValues = getFieldDisplayValues({
    fieldConfig: fieldConfig,
    reduceOptions: { calcs: [] },
    replaceVariables,
    theme: theme,
    data: frame,
    timeZone,
    sparkline: true,
  });

  const slots = fieldDisplayValues.map((field) => {
    return (
      <div key={field.name}>
        <TickerTapeItem
          itemAmount={itemAmount}
          height={height}
          width={width}
          key={field.name}
          value={field.display}
          title={field.name}
          colorMode={BigValueColorMode.Value}
          graphMode={BigValueGraphMode.Line}
          textMode={BigValueTextMode.ValueAndName}
          justifyMode={BigValueJustifyMode.Center}
          theme={theme}
          sparkline={field.sparkline}
        />
      </div>
    );
  });

  return (
    <Slideshow
      alignment={alignment}
      autoPlayControl={autoPlayControl}
      direction={direction}
      gap={gap}
      intervalControl={intervalControl}
      itemAmount={itemAmount}
      pauseOnHover={pauseOnHover}
      startFrom={startFrom}
      transitionDuration={transitionDuration}
      slots={slots}
    />
  );
};

interface TickerTapeItemProps {
  itemAmount: number;
  value: DisplayValue;
  title: string;
  colorMode: BigValueColorMode;
  graphMode: BigValueGraphMode;
  height: number;
  width: number;
  color?: string;
  textMode: BigValueTextMode;
  justifyMode: BigValueJustifyMode;
  theme: GrafanaTheme2;
  sparkline?: FieldSparkline;
}

function TickerTapeItem({
  itemAmount,
  value,
  title,
  colorMode,
  graphMode,
  height,
  width,
  color,
  textMode,
  justifyMode,
  theme,
  sparkline,
}: TickerTapeItemProps) {
  const theWidth = width / itemAmount;
  return (
    <BigValue
      theme={theme}
      value={value}
      height={height}
      width={theWidth}
      colorMode={colorMode}
      graphMode={graphMode}
      textMode={textMode}
      justifyMode={justifyMode}
      sparkline={graphMode === BigValueGraphMode.None ? undefined : sparkline}
    />
  );
}

// ({ valueText, title, colorMode, graphMode, height, width, color, textMode, justifyMode }) => {};
