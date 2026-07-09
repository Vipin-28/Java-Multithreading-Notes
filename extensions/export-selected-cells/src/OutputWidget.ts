import { Widget } from '@lumino/widgets';

export class OutputWidget extends Widget {

  constructor() {
    super();

    this.id = 'python-output-console';
    this.title.label = 'Python Output';
    this.title.closable = true;

    this.node.style.padding = '10px';
    this.node.style.overflow = 'auto';
    this.node.style.whiteSpace = 'pre-wrap';
    this.node.textContent = 'No output';
  }

  setOutput(text: string) {
    this.node.textContent = text;
  }
}