'use client'

import Lottie from "lottie-react";
import Header from "@/components/Header";
import animationData from '../../public/Lonely-404.json';

export default function NotFound() {
    return (
        <>
            <Header></Header>

            <div className="flex justify-center items-center" style={{ height: 'calc(100vh - 4.5rem)' }}>
                <Lottie className="w-150 h-150" animationData={animationData} loop={true} />
            </div>
        </>
    );
}
