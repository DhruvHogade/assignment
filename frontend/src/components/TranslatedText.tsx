"use client";

import { useState, useEffect, useRef, ElementType, ComponentPropsWithoutRef } from 'react';
import { useTranslation } from '@/context/TranslationContext';

type TranslatedTextProps<T extends ElementType = 'span'> = {
    children: string;
    as?: T;
} & Omit<ComponentPropsWithoutRef<T>, 'children'>;


export default function TranslatedText<T extends ElementType = 'span'>({
    children,
    as,
    className,
    style,
    ...rest
}: TranslatedTextProps<T>) {
    const Component = as || 'span';
    const { currentLanguage, translate, isInitialized } = useTranslation();
    const [translatedText, setTranslatedText] = useState<string>(children);
    const [isLoading, setIsLoading] = useState(false);
    const lastTranslatedLang = useRef<string>('en');
    const lastChildren = useRef<string>(children);


    useEffect(() => {

        if (!isInitialized) return;

        let isMounted = true;

        const translateText = async () => {

            if (currentLanguage === 'en') {
                setTranslatedText(children);
                lastTranslatedLang.current = 'en';
                lastChildren.current = children;
                return;
            }


            if (lastTranslatedLang.current === currentLanguage && lastChildren.current === children) {
                return;
            }

            setIsLoading(true);

            try {
                const result = await translate(children);
                if (isMounted) {
                    setTranslatedText(result);
                    lastTranslatedLang.current = currentLanguage;
                    lastChildren.current = children;
                }
            } catch (error) {
                console.error('Translation failed:', error);
                if (isMounted) {
                    setTranslatedText(children);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        translateText();

        return () => {
            isMounted = false;
        };
    }, [children, currentLanguage, translate, isInitialized]);

    const componentProps = {
        className,
        style: {
            ...style,
            opacity: isLoading ? 0.7 : 1,
            transition: 'opacity 0.2s ease'
        },
        ...rest
    };

    return (
        <Component {...componentProps}>
            {translatedText}
        </Component>
    );
}
