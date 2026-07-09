import { Widget } from '@lumino/widgets';

export class ConsolePanel extends Widget {
    private cursorVisible = true;
    private output = '';

  constructor() {
    super();

    this.id = 'python-console';
    this.title.label = 'Console';
    this.title.closable = false;

    this.addClass('jp-CodeConsole');

this.node.style.fontFamily = 'var(--jp-code-font-family)';
this.node.style.fontSize = 'var(--jp-code-font-size)';
this.node.style.whiteSpace = 'pre-wrap';
this.node.style.overflow = 'auto';
      this.node.style.background = 'var(--jp-layout-color2)';
this.node.style.color = 'var(--jp-ui-font-color1)';
this.node.style.borderTop = '1px solid var(--jp-border-color2)';
this.node.style.padding = '8px';
this.node.style.fontSize = '13px';

    this.node.textContent = '';
      this.startCursor();
  }

  protected onAfterAttach(): void {

    this.node.style.minHeight = '120px';

  }
    private startCursor() {

  window.setInterval(() => {

  this.cursorVisible = !this.cursorVisible;

  this.render();

}, 500);

}

private render() {

  const cursor = this.cursorVisible ? "█" : " ";

  this.node.textContent = this.output + cursor;

  this.node.scrollTop = this.node.scrollHeight;

}

  clear() {

  this.output = '';

  this.render();

}

  append(text: string) {

  this.output += text;

  this.render();

}
}