/* eslint-disable @typescript-eslint/no-explicit-any */

import clsx from "clsx";

export default function Card({ children, className }: any) {
    return (
        <div className={clsx('card shadow-none bg-transparent border w-full border-[var(--custom-border)]', className)} style={{
            borderRadius: '0.8rem'
        }}>
            {children}
        </div>
    );
}