export class SelectionManager {

  mark(sharedModel: any): void {
    sharedModel.setMetadata('exportSelected', true);
  }

  unmark(sharedModel: any): void {
    sharedModel.deleteMetadata('exportSelected');
  }

  isMarked(sharedModel: any): boolean {
    return sharedModel.getMetadata('exportSelected') === true;
  }
}