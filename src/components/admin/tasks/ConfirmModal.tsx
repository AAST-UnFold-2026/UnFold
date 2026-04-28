import React from 'react';
import { BaseModal } from './BaseModal';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText: string;
  confirmVariant?: 'default' | 'destructive';
}

export function ConfirmModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  confirmText,
  confirmVariant = 'destructive'
}: ConfirmModalProps) {
  const footer = (
    <>
      <Button variant="ghost" onClick={onClose}>Cancel</Button>
      <Button variant={confirmVariant} onClick={() => { onConfirm(); onClose(); }}>
        {confirmText}
      </Button>
    </>
  );

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title={title} footer={footer} maxWidth="max-w-md">
      <div className="flex flex-col items-center text-center space-y-4 py-4">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${confirmVariant === 'destructive' ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
          <AlertTriangle size={32} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
      </div>
    </BaseModal>
  );
}
