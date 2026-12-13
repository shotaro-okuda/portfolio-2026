import { Dialog } from '@mantle-ui/react/dialog';
import { type ReactNode, useState } from 'react';

interface Props {
  /** 開くボタンの文言 */
  label: string;
  /** ダイアログの見出し */
  title: string;
  children: ReactNode;
}

/**
 * Mantle UI の Dialog を unstyled で使い、見た目は src/styles/mantle.css（--ds-* トークン）で当てる。
 * フォーカストラップ・Esc で閉じる・スクロールロックは Mantle UI 側が担当する。
 */
export default function DsDialog({ label, title, children }: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <button type="button" className="ds-react-button" onClick={() => setVisible(true)}>
        {label}
      </button>
      <Dialog
        unstyled
        visible={visible}
        onHide={() => setVisible(false)}
        header={title}
        modal
        dismissableMask
        draggable={false}
        resizable={false}
        ariaCloseIconLabel="閉じる"
        pt={{
          mask: { className: 'ds-dialog__mask' },
          root: { className: 'ds-dialog' },
          header: { className: 'ds-dialog__header' },
          headerTitle: { className: 'ds-dialog__title' },
          closeButton: { className: 'ds-dialog__close' },
          content: { className: 'ds-dialog__content' },
        }}
      >
        {children}
      </Dialog>
    </>
  );
}
