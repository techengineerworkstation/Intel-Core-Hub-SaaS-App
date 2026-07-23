import { Fragment, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import { XMarkIcon } from '@heroicons/react/24/outline'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  children: ReactNode
}

export const Modal = ({ isOpen, onClose, title, size = 'md', children }: ModalProps) => {
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <Fragment>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-[90vw] max-h-[90vh] overflow-y-auto p-4"
            style={{ maxWidth: size === 'sm' ? '400px' : size === 'md' ? '500px' : size === 'lg' ? '700px' : '900px' }}
          >
            <div className="bg-white rounded-2xl shadow-metallic-xl overflow-hidden mx-auto">
              {title && (
                <div className="flex items-center justify-between px-6 py-4 border-b border-metallic-100">
                  <h2 className="text-lg font-semibold text-metallic-900">{title}</h2>
                  <button
                    onClick={onClose}
                    className="p-2 text-metallic-400 hover:text-metallic-600 hover:bg-metallic-100 rounded-lg transition-colors"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </div>
              )}
              <div className="p-6">{children}</div>
            </div>
          </motion.div>
        </Fragment>
      )}
    </AnimatePresence>
  )
}
