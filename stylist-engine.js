// Stylist Engine - AI Logic for Style Sense-AI
const StylistEngine = {
    SKIN_TONES: [
        { id: 'fair', label: 'Fair / Porcelain', colors: ['Soft Blues', 'Cool Pinks', 'Lavender', 'Silver'] },
        { id: 'light', label: 'Light / Ivory', colors: ['Peach', 'Seafoam Green', 'Gold', 'Warm Neutrals'] },
        { id: 'medium', label: 'Medium / Olive', colors: ['Earthy Greens', 'Mustard', 'Terracotta', 'Warm Gold'] },
        { id: 'tan', label: 'Tan / Bronze', colors: ['Turquoise', 'Bright Orange', 'Rich Browns', 'Cream'] },
        { id: 'deep', label: 'Deep / Ebony', colors: ['Royal Blue', 'Emerald Green', 'Vivid Yellow', 'Pure White'] },
    ],

    VIBES: ['Minimalist', 'Streetwear', 'Formal Elegance', 'Bohemian', 'Cyberpunk', 'Old Money'],
    OCCASIONS: ['Wedding', 'Job Interview', 'First Date', 'Casual Brunch', 'Gala', 'Night Out'],
    BODY_TYPES: ['Rectangle', 'Pear', 'Inverted Triangle', 'Hourglass', 'Apple'],

    // Curated outfit image URLs from Unsplash
    OUTFIT_IMAGES: {
        'male-minimalist': 'https://images.unsplash.com/photo-1594932224456-74a7164a1324?auto=format&fit=crop&q=80&w=800',
        'male-streetwear': 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800',
        'male-formalelegance': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
        'male-bohemian': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800',
        'male-cyberpunk': 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800',
        'male-oldmoney': 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=800',
        'female-minimalist': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
        'female-streetwear': 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
        'female-formalelegance': 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
        'female-bohemian': 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800',
        'female-cyberpunk': 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=800',
        'female-oldmoney': 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800',
        'other-minimalist': 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800',
        'other-streetwear': 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800',
        'other-formalelegance': 'https://images.unsplash.com/photo-1558769132-cb1aea3c1c2e?auto=format&fit=crop&q=80&w=800',
        'other-bohemian': 'https://images.unsplash.com/photo-1467043237213-65f2da53396f?auto=format&fit=crop&q=80&w=800',
        'other-cyberpunk': 'https://images.unsplash.com/photo-1558769132-cb1aea3c1c2e?auto=format&fit=crop&q=80&w=800',
        'other-oldmoney': 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800',
    },

    analyzeColorPalette(skinToneId) {
        const tone = this.SKIN_TONES.find(t => t.id === skinToneId);
        return tone ? tone.colors : ['Neutrals', 'Monochrome'];
    },

    getOutfitImage(gender, vibe) {
        // Normalize vibe name: remove spaces and convert to lowercase
        const vibeKey = vibe.toLowerCase().replace(/\s+/g, '');
        const key = `${gender}-${vibeKey}`;
        console.log('Looking for image with key:', key); // Debug log
        const imageUrl = this.OUTFIT_IMAGES[key] || this.OUTFIT_IMAGES['male-minimalist'];
        console.log('Selected image URL:', imageUrl); // Debug log
        return imageUrl;
    },

    generateOutfitRecommendation(inputs) {
        const { gender, skinTone, occasion, vibe, weather, colorPreference, bodyType } = inputs;

        const palette = this.analyzeColorPalette(skinTone);
        const color = colorPreference || palette[0];
        const outfitImage = this.getOutfitImage(gender, vibe);

        // Simulated AI Logic for Unique Outfits
        const recommendation = {
            title: `${vibe} ${occasion} Ensemble`,
            description: `A customized ${gender} outfit designed for a ${vibe} look. Given your ${skinTone} skin tone and ${bodyType} body type, we've selected ${color} as the primary focus.`,
            explanation: `The ${color} palette complements your ${skinTone} skin tone perfectly, creating a natural glow. The ${vibe} style is ideal for a ${occasion} as it balances ${weather === 'cold' ? 'warmth' : 'breathability'} with high-fashion aesthetics. We recommend tailored fits to highlight your ${bodyType} frame.`,
            items: [
                { type: 'Top', name: `${color} Tailored ${weather === 'cold' ? 'Overcoat' : 'Silk Shirt'}` },
                { type: 'Bottom', name: `Charcoal ${gender === 'female' ? 'Midi Skirt' : 'Structured Trousers'}` },
                { type: 'Shoes', name: `Premium ${colorPreference ? 'Matching' : 'Neutral'} Footwear` },
                { type: 'Accessory', name: `Minimalist ${skinTone === 'fair' ? 'Silver' : 'Gold'} Watch` }
            ],
            hairstyle: `For a ${occasion}, a ${vibe === 'Streetwear' ? 'textured messy look' : 'sleek back-tapered style'} would add the perfect finishing touch.`,
            image: outfitImage,
            colorPalette: palette,
            id: Date.now().toString(),
            timestamp: new Date().toISOString()
        };

        return recommendation;
    },

    rateOutfitPhoto(photoUrl) {
        // Simulated AI rating
        const score = Math.floor(Math.random() * (10 - 7 + 1) + 7); // Random 7-10 for positivity
        const suggestions = [
            "Try adding a structured blazer to elevate the silhouette.",
            "The color harmony is excellent, but consider a bolder accessory.",
            "A slightly more tailored fit on the trousers would perfect the look.",
            "Consider adding a statement piece to create a focal point.",
            "The proportions are great - perhaps experiment with different textures."
        ];

        // Randomly select 2-3 suggestions
        const selectedSuggestions = suggestions
            .sort(() => 0.5 - Math.random())
            .slice(0, Math.floor(Math.random() * 2) + 2);

        return {
            score,
            suggestions: selectedSuggestions,
            timestamp: new Date().toISOString()
        };
    },

    analyzeWardrobe(items) {
        if (items.length < 3) {
            return null;
        }

        const combinations = [];

        // Generate outfit combinations
        for (let i = 0; i < Math.min(3, items.length - 1); i++) {
            const item1 = items[i];
            const item2 = items[i + 1];
            combinations.push(
                `Pair your ${item1.name} with ${item2.name} for a ${['modern street', 'sophisticated evening', 'casual weekend'][i % 3]} look.`
            );
        }

        return combinations;
    }
};
