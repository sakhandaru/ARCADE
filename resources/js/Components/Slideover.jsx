import { Fragment } from 'react';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { X } from 'lucide-react';

/**
 * Slideover Component
 * A premium side panel component for ARCADE.
 */
export default function Slideover({
    show = false,
    title = '',
    onClose = () => {},
    children,
    maxWidth = 'md',
    position = 'right',
}) {
    const maxWidthClass = {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        '2xl': 'max-w-2xl',
        full: 'max-w-full',
    }[maxWidth];

    const positionClasses = {
        right: {
            enter: 'transform transition ease-in-out duration-500 sm:duration-700',
            enterFrom: 'translate-x-full',
            enterTo: 'translate-x-0',
            leave: 'transform transition ease-in-out duration-500 sm:duration-700',
            leaveFrom: 'translate-x-0',
            leaveTo: 'translate-x-full',
            container: 'fixed inset-y-0 right-0 flex max-w-full pl-10',
        },
        left: {
            enter: 'transform transition ease-in-out duration-500 sm:duration-700',
            enterFrom: '-translate-x-full',
            enterTo: 'translate-x-0',
            leave: 'transform transition ease-in-out duration-500 sm:duration-700',
            leaveFrom: 'translate-x-0',
            leaveTo: '-translate-x-full',
            container: 'fixed inset-y-0 left-0 flex max-w-full pr-10',
        },
    }[position];

    return (
        <Transition show={show} as={Fragment}>
            <Dialog as="div" className="relative z-[100]" onClose={onClose}>
                {/* Backdrop */}
                <TransitionChild
                    as={Fragment}
                    enter="ease-in-out duration-500"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in-out duration-500"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm transition-opacity" />
                </TransitionChild>

                <div className="fixed inset-0 overflow-hidden">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className={positionClasses.container}>
                            <TransitionChild
                                as={Fragment}
                                enter={positionClasses.enter}
                                enterFrom={positionClasses.enterFrom}
                                enterTo={positionClasses.enterTo}
                                leave={positionClasses.leave}
                                leaveFrom={positionClasses.leaveFrom}
                                leaveTo={positionClasses.leaveTo}
                            >
                                <DialogPanel className={`pointer-events-auto w-screen ${maxWidthClass}`}>
                                    <div className="flex h-full flex-col overflow-y-scroll bg-neutral-900 shadow-2xl border-l border-white/10">
                                        <div className="px-6 py-8 sm:px-8 border-b border-white/5">
                                            <div className="flex items-start justify-between">
                                                <DialogTitle className="text-xl font-bold font-creato uppercase tracking-wider text-white">
                                                    {title}
                                                </DialogTitle>
                                                <div className="ml-3 flex h-7 items-center">
                                                    <button
                                                        type="button"
                                                        className="relative rounded-md text-neutral-400 hover:text-white focus:outline-none transition-colors"
                                                        onClick={onClose}
                                                    >
                                                        <span className="absolute -inset-2.5" />
                                                        <span className="sr-only">Close panel</span>
                                                        <X className="h-6 w-6" aria-hidden="true" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="relative flex-1 px-6 py-8 sm:px-8 font-azeret text-sm text-neutral-300">
                                            {children}
                                        </div>
                                    </div>
                                </DialogPanel>
                            </TransitionChild>
                        </div>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
