import { Notebook } from '@jupyterlab/notebook';
import { SelectionManager } from './SelectionManager';

const selectionManager = new SelectionManager();

export function exportSelectedCells(notebook: Notebook): string {

  let output = '';

  notebook.widgets.forEach((cell, index) => {

    if (!selectionManager.isMarked(cell.model.sharedModel)) {
      return;
    }

    output += `# -------------------------\n`;
    output += `# Cell ${index + 1}\n`;
    output += `# -------------------------\n\n`;

    output += cell.model.sharedModel.getSource();

    output += '\n\n';

  });

  return output;
}