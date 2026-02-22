export interface InputHandlers {
  onAction: () => void;
  onFirstInteraction?: () => void;
}

const ACTION_KEYS = new Set(['Space', 'ArrowUp', 'KeyW', 'Enter']);

export class InputSystem {
  private readonly target: HTMLElement;
  private readonly handlers: InputHandlers;
  private interacted = false;

  constructor(target: HTMLElement, handlers: InputHandlers) {
    this.target = target;
    this.handlers = handlers;

    window.addEventListener('keydown', this.handleKeyDown);
    this.target.addEventListener('pointerdown', this.handlePointerDown, { passive: false });
  }

  destroy(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    this.target.removeEventListener('pointerdown', this.handlePointerDown);
  }

  private markInteraction(): void {
    if (!this.interacted) {
      this.interacted = true;
      this.handlers.onFirstInteraction?.();
    }
  }

  private fireAction(): void {
    this.markInteraction();
    this.handlers.onAction();
  }

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (event.repeat || !ACTION_KEYS.has(event.code)) {
      return;
    }

    event.preventDefault();
    this.fireAction();
  };

  private handlePointerDown = (event: PointerEvent): void => {
    event.preventDefault();
    this.fireAction();
  };
}
