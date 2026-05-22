export class Toast {
  private static container: HTMLElement;

  private static init() {
    if (this.container) return;
    this.container = document.createElement('div');
    this.container.id = 'toast-container';
    document.body.appendChild(this.container);
  }

  public static show(message: string, type: 'success' | 'error' | 'info' = 'success') {
    this.init();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <div class="flex items-center space-x-3">
        ${type === 'success'
          ? '<svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>'
          : type === 'info'
            ? '<svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>'
            : '<svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>'
        }
        <span class="text-sm font-bold">${message}</span>
      </div>
    `;

    this.container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('active'), 100);

    // Remove after 3s
    setTimeout(() => {
      toast.classList.remove('active');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
}

export class Modal {
  private static overlay: HTMLElement;

  public static show(title: string, content: string, onConfirm?: () => void) {
    this.overlay = document.createElement('div');
    this.overlay.className = 'modal-overlay';
    this.overlay.innerHTML = `
      <div class="modal-content animate-fade-in shadow-2xl">
        <h3 class="text-2xl font-black text-navy mb-4">${title}</h3>
        <div class="mb-8 text-gray-500 font-medium">${content}</div>
        <div class="flex justify-end space-x-4">
          <button id="modal-cancel" class="px-6 py-3 rounded-2xl font-bold text-gray-400 hover:bg-gray-100 transition-colors">Cancel</button>
          <button id="modal-confirm" class="px-6 py-3 rounded-2xl bg-primary text-navy font-black hover:scale-105 transition-transform shadow-lg shadow-primary/20">Confirm</button>
        </div>
      </div>
    `;

    document.body.appendChild(this.overlay);
    setTimeout(() => this.overlay.classList.add('active'), 10);

    const close = () => {
      this.overlay.classList.remove('active');
      setTimeout(() => this.overlay.remove(), 300);
    };

    this.overlay.querySelector('#modal-cancel')?.addEventListener('click', () => this.hide());
    this.overlay.querySelector('#modal-confirm')?.addEventListener('click', () => {
      if (onConfirm) onConfirm();
      this.hide();
    });
  }

  public static hide() {
    if (this.overlay) {
        this.overlay.classList.remove('active');
        setTimeout(() => this.overlay.remove(), 300);
    }
  }
}
