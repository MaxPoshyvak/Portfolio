'use client';

import { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
}

export default function TiltCard({ children, className = '' }: TiltCardProps) {
    // За замовчуванням вважаємо, що це десктоп (щоб не ламати SSR)
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Функція для перевірки ширини екрана
        const checkMobile = () => {
            // 768px - це стандартний брейкпоінт 'md' у Tailwind (планшети та телефони)
            setIsMobile(window.innerWidth < 768);
        };

        // Перевіряємо одразу при монтуванні
        checkMobile();

        // Вішаємо слухача на зміну розміру вікна (якщо хтось переверне телефон або звузить браузер)
        window.addEventListener('resize', checkMobile);

        // Прибираємо слухача при видаленні компонента (очистка пам'яті)
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <Tilt
            tiltEnable={!isMobile} // Магія тут: на мобільних нахил вимикається повністю
            glareEnable={!isMobile} // Відблиск також вимикаємо для економії ресурсів телефону
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            perspective={1000}
            scale={isMobile ? 1 : 1.02} // На мобільних не збільшуємо картку, на десктопі - збільшуємо
            transitionSpeed={2500}
            glareMaxOpacity={0.01}
            glareColor="#ffffff"
            glarePosition="all"
            glareBorderRadius="1.5rem" // 1.5rem = 3xl (підходить для твоїх карток проектів)
            className={`w-full h-full ${className}`}>
            {children}
        </Tilt>
    );
}
