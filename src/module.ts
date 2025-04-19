import { PanelPlugin } from '@grafana/data';

import { TickerTapePanel } from './components/TickerTapePanel/TickerTapePanel';
import { PanelOptions } from './types';

export const plugin = new PanelPlugin<PanelOptions>(TickerTapePanel).useFieldConfig().setPanelOptions((builder) => {
  return builder
    .addRadio({
      path: 'alignment',
      defaultValue: 'center',
      name: 'Alignment',
      settings: {
        options: [
          {
            value: 'center',
            label: 'Center',
          },
          {
            value: 'left',
            label: 'Left',
          },
          {
            value: 'right',
            label: 'Right',
          },
        ],
      },
    })
    .addBooleanSwitch({
      path: 'autoPlayControl',
      defaultValue: true,
      name: 'Auto play control',
    })
    .addRadio({
      path: 'direction',
      defaultValue: 'left',
      name: 'Direction',
      settings: {
        options: [
          {
            value: 'left',
            label: 'Left',
          },
          {
            value: 'right',
            label: 'Right',
          },
          {
            value: 'bottom',
            label: 'Bottom',
          },
          {
            value: 'top',
            label: 'Top',
          },
        ],
      },
    })
    .addNumberInput({
      path: 'gap',
      defaultValue: 0,
      name: 'Gap',
    })
    .addNumberInput({
      path: 'intervalControl',
      defaultValue: 3,
      name: 'Interval control',
    })
    .addNumberInput({
      path: 'itemAmount',
      defaultValue: 1,
      name: 'Item amount',
    })
    .addBooleanSwitch({
      path: 'pauseOnHover',
      defaultValue: true,
      name: 'Pause on hover',
    })
    .addNumberInput({
      path: 'startFrom',
      defaultValue: 0,
      name: 'Start from',
    })
    .addNumberInput({
      path: 'transitionDuration',
      defaultValue: 0.5,
      name: 'Transition duration',
    });
});
