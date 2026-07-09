export class CellSelectionManager {
  private selected = new Set<number>();

  select(index: number): void {
    this.selected.add(index);
  }

  unselect(index: number): void {
    this.selected.delete(index);
  }

  isSelected(index: number): boolean {
    return this.selected.has(index);
  }

  getSelected(): number[] {
    return [...this.selected].sort((a, b) => a - b);
  }

  clear(): void {
    this.selected.clear();
  }
}