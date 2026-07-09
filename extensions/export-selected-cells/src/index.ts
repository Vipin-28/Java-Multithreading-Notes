import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';

import {
  ICommandPalette
} from '@jupyterlab/apputils';
import {
  INotebookTracker,
  NotebookPanel
} from '@jupyterlab/notebook';
import { ToolbarButton } from '@jupyterlab/ui-components';
import { WidgetExtension } from './WidgetExtension';
import { SelectionManager } from './SelectionManager';
import { exportSelectedCells } from './ExportService';
import { runPython } from './RunPythonService';
import { IEditorTracker } from '@jupyterlab/fileeditor';
import '../style/index.css';
import { ConsolePanel } from './ConsolePanel';
import { runIcon} from '@jupyterlab/ui-components';
import { savePython } from './SavePythonService';

const COMMAND_ID = 'export-selected-cells:export';
const MARK_COMMAND_ID = 'export-selected-cells:mark-current';
const RUN_COMMAND_ID = 'export-selected-cells:run-python';
const selectionManager = new SelectionManager();

const plugin: JupyterFrontEndPlugin<void> = {
  id: 'export-selected-cells:plugin',
  autoStart: true,
  requires: [INotebookTracker, ICommandPalette, IEditorTracker],

  activate: (
    app: JupyterFrontEnd,
    tracker: INotebookTracker,
    palette: ICommandPalette,
    editorTracker: IEditorTracker
  ) => {
      console.log(
  app.commands.listCommands().filter(cmd => cmd.includes('launcher'))
);

console.log(
  app.commands.listCommands().filter(cmd => cmd.includes('notebook'))
);
    console.log('Export Selected Cells extension activated');
      const consolePanel = new ConsolePanel();
      console.log(consolePanel.id);

        app.shell.add(consolePanel, 'right');
        
        app.shell.activateById(consolePanel.id);
      app.docRegistry.addWidgetExtension(
          'Notebook',
          new WidgetExtension()
      );

   app.commands.addCommand(COMMAND_ID, {
  label: 'Export Selected',
  execute:async  () => {

      const current = tracker.currentWidget;
    
      if (!current) {
        window.alert('No notebook is open');
        return;
      }
    
      const notebookPath = current.context.path;

const content = exportSelectedCells(current.content);

console.log("Notebook Path:", notebookPath);
    
      if (!content.trim()) {
        window.alert('No cells selected');
        return;
      }
    
      const result = await savePython(
          notebookPath,
          content
        );
        
        console.log(result);
    
    }
});
   app.commands.addCommand(RUN_COMMAND_ID, {
  label: 'Run Python',
  execute: async () => {

    try {

      const editor = editorTracker.currentWidget;

        if (!editor) {
          window.alert('No Python file is open');
          return;
        }
        await editor.context.save();
        console.log('Editor path:', editor.context.path);
        const path = editor.context.path;
        
        const result = await runPython('/' + path);
        consolePanel.clear();

            if (result.stderr && result.stderr.trim()) {
            
                consolePanel.append(result.stderr);
            
            } else {
            
                consolePanel.append(
                    result.stdout.trim() || 'Program executed successfully.'
                );
            
            }
            

    } catch (err) {

      console.error(err);
    
      consolePanel.clear();
        consolePanel.append(String(err));
    
    }
  }
});
      
    app.commands.addCommand(MARK_COMMAND_ID, {
      label: 'Select/Unselect',
      execute: () => {
    
        const current = tracker.currentWidget;
    
        if (!current) {
          window.alert('No notebook is open');
          return;
        }
    
        const cell = current.content.activeCell;
    
        if (!cell) {
          window.alert('No active cell');
          return;
        }
    
        const sharedModel = cell.model.sharedModel;

        if (selectionManager.isMarked(sharedModel)) {

          selectionManager.unmark(sharedModel);
        
          cell.node.classList.remove('jp-ExportSelected');
        
        } else {
        
          selectionManager.mark(sharedModel);
        
          cell.node.classList.add('jp-ExportSelected');
        
        }
    
      }
    });
//    app.commands.commandExecuted.connect(async (_, args) => {
//   if (args.id === 'launcher:create') {
//     console.log('Launcher clicked');

//     await app.commands.execute('notebook:create-new');

//     return;
//   }
// });
    app.restored.then(() => {

  const button = document.querySelector(
    '[data-command="launcher:create"]'
  );

  if (!button) {
    return;
  }

  button.addEventListener(
    'click',
    async (event) => {

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      await app.commands.execute('notebook:create-new');

    },
    true
  );

});

    palette.addItem({
      command: COMMAND_ID,
      category: 'Notebook'
    });
    palette.addItem({
     command: MARK_COMMAND_ID,
     category: 'Notebook'
    });
    palette.addItem({
      command: RUN_COMMAND_ID,
      category: 'Python'
    });
    app.contextMenu.addItem({
      command: RUN_COMMAND_ID,
      selector: '.jp-FileEditor'
    });
    palette.addItem({
  command: 'custom:new-notebook',
  category: 'Custom'
});

    tracker.widgetAdded.connect((_, panel: NotebookPanel) => {
    
      const button = new ToolbarButton({
        label: 'Export Selected',
        onClick: () => {
          app.commands.execute(COMMAND_ID);
        }
      });
    const markButton = new ToolbarButton({
      label: 'Select/Unselect',
      onClick: () => {
        app.commands.execute(MARK_COMMAND_ID);
      }
    });

panel.toolbar.insertItem(9, 'mark-cell', markButton);
    
      panel.toolbar.insertItem(10, 'export-selected', button);

    
    });

    editorTracker.widgetAdded.connect((_, editor) => {

      const runButton = new ToolbarButton({
        label: 'Run',
         icon: runIcon,
        onClick: () => {
          app.commands.execute(RUN_COMMAND_ID);
        }
      });
    
      editor.toolbar.insertItem(
        10,
        'run-python',
        runButton
      );
    
    });

    const originalLauncher = app.commands.commandExecuted;

originalLauncher.connect(async (_, args) => {
  if (args.id === 'launcher:create') {
    console.log('Launcher clicked');
  }
});
  }
};

export default plugin;