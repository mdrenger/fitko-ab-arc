import { useEffect } from 'react';
import { useLocation } from '@docusaurus/router';

const MAX_ATTEMPTS = 60;

export default function ScrollToAnchor() {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;
        const id = decodeURIComponent(location.hash.substring(1)); // Remove #
        let attempts = 0;

        const scrollToElement = () => {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return;
            }

            if (attempts < MAX_ATTEMPTS) {
                attempts++;
                requestAnimationFrame(scrollToElement);
            }
        };

        requestAnimationFrame(scrollToElement);
    }, [location.hash]);

    return null;
}
