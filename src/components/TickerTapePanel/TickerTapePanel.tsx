import React from 'react';
import { Slideshow } from '../Slider/Slideshow';
import { PanelOptions } from '../../types';

export const TickerTapePanel = ({ options }: { options: PanelOptions }) => {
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

  const slots = [
    <div key="1">
      <h1>Hello</h1>
    </div>,
    <div key="2">
      <h1>Hello</h1>
    </div>
  ];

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
