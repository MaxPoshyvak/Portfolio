'use client';

import Tilt from 'react-parallax-tilt';
import useMediaQuery from '@/hooks/useMediaQuery';

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
}

export default function TiltCard({ children, className = '' }: TiltCardProps) {
    const canTilt = useMediaQuery('(min-width: 768px) and (hover: hover) and (pointer: fine)');

    if (!canTilt) {
        return <div className={`w-full h-full ${className}`}>{children}</div>;
    }

    return (
        <Tilt
            tiltEnable
            glareEnable={false}
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            perspective={1000}
            scale={1.015}
            transitionSpeed={400}
            className={`w-full h-full ${className}`}>
            {children}
        </Tilt>
    );
}
