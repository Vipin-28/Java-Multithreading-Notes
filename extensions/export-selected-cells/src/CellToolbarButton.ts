import { ToolbarButton } from '@jupyterlab/ui-components';

export function createSelectButton(
  onToggle: (selected: boolean) => void
): ToolbarButton {

  let selected = false;

  const button = new ToolbarButton({
    label: 'Select',
    onClick: () => {

      selected = !selected;

      const span = button.node.querySelector('.jp-ToolbarButtonComponent-label');

      if (span) {
        span.textContent = selected ? '✓ Selected' : 'Select';
      }

      onToggle(selected);
    }
  });

  return button;
}