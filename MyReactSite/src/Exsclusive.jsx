import { useEffect, useRef, useState } from 'react';

function Exclusive() {
    const [isVisible, setIsVisible] = useState(false);
    const articleRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (articleRef.current) {
            observer.observe(articleRef.current);
        }

        return () => {
            if (articleRef.current) {
                observer.unobserve(articleRef.current);
            }
        };
    }, []);

    return(
        <div className="exclusive">
            <article 
                ref={articleRef}
                className={`exclusive__article ${isVisible ? 'visible' : ''}`}
            >
                <div className="exc">
                Встречайте G63 AMG в цвете «Тёмный графит» — воплощение несокрушимой мощи и безупречного стиля. Этот автомобиль не просто выделяется на дороге, он диктует свои правила, оставляя за собой лишь безмолвное восхищение. Готовы завладеть вниманием мира? Ваш легендарный внедорожник ждёт вас.
                <img src='/AMG2.png' alt="AMG"></img>
                </div>
            </article>
        </div>
    )
}

export default Exclusive;