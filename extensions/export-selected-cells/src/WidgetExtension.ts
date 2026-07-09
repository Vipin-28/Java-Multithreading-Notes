import { IDisposable, DisposableDelegate } from '@lumino/disposable';
import { DocumentRegistry } from '@jupyterlab/docregistry';
import { NotebookPanel } from '@jupyterlab/notebook';
import { SelectionManager } from './SelectionManager';


const selectionManager = new SelectionManager();

export class WidgetExtension
  implements DocumentRegistry.IWidgetExtension<NotebookPanel, DocumentRegistry.IModel>
{
  createNew(panel: NotebookPanel): IDisposable {

    console.log('Notebook opened:', panel.title.label);

    panel.context.ready.then(() => {

          console.log(
            'Notebook contains',
            panel.content.widgets.length,
            'cells'
          );
        
          panel.content.widgets.forEach(cell => {
        
            if (selectionManager.isMarked(cell.model.sharedModel)) {
              cell.node.classList.add('jp-ExportSelected');
            }
        
          });
        
        });

    return new DisposableDelegate(() => {
      console.log('Notebook closed');
    });
  }
}