// Kerala Immersion – Typography from Stitch designs
// Fonts: Fraunces (Serif headings), Work Sans / General Sans (Body), Manjari (Malayalam)
export const Fonts = {
    serif: 'Fraunces_700Bold',
    serifMedium: 'Fraunces_600SemiBold',
    sans: 'WorkSans_500Medium',
    sansBold: 'WorkSans_700Bold',
    sansLight: 'WorkSans_400Regular',
    malayalam: 'Manjari_400Regular',
    malayalamBold: 'Manjari_700Bold',
};

export const Typography = {
    h1: { fontFamily: Fonts.serif, fontSize: 32, letterSpacing: -0.5, lineHeight: 38 },
    h2: { fontFamily: Fonts.serifMedium, fontSize: 24, lineHeight: 30 },
    h3: { fontFamily: Fonts.serifMedium, fontSize: 20, lineHeight: 26 },
    body: { fontFamily: Fonts.sans, fontSize: 16, lineHeight: 24 },
    bodySmall: { fontFamily: Fonts.sansLight, fontSize: 14, lineHeight: 20 },
    label: { fontFamily: Fonts.sansBold, fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase' as const },
    labelSmall: { fontFamily: Fonts.sansBold, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase' as const },
    malayalamHero: { fontFamily: Fonts.malayalamBold, fontSize: 48, lineHeight: 56 },
    malayalamBody: { fontFamily: Fonts.malayalam, fontSize: 18, lineHeight: 26 },
    malayalamLarge: { fontFamily: Fonts.malayalamBold, fontSize: 24, lineHeight: 32 },
};
