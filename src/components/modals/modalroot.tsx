'use client';

import { useState } from 'react';
import Modal from './modal';
import { useModal } from './modalcontext';

export default function ModalRoot() {
  const { close } = useModal();
  const [open, setOpen] = useState(false);

  return <Modal open={open} onClose={close} />;
}
