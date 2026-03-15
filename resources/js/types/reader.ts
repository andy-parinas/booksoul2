
export interface BrainProfile {
    title: string;
    icon: string;
    description: string;
}

export interface StyleTraits {
    lyrical: number;
    nonlinear: number;
    interior_monologue: number;
}

export interface EmotionalTraits {
    existential: number;
    moral_ambiguity: number;
    redemption: number;
}


export interface MoodSwatch {
    hex: string;
    label: string;
}

export interface ReadingStats {
    booksRead: number;
    avgRating: number;
    favGenre: string;
    pace: string | null;
    booksThisYear: number;
    uniqueAuthors: number;
}


export interface ReadingProfile {
    id: number;
    user_id: number;
    archetype_name: string;
    archetype_slug: string;
    archetype_icon: string;
    archetype_summary: string;
    brain_profiles: BrainProfile[];
    style_traits: StyleTraits;
    emotional_traits: EmotionalTraits;
    mood_palette: MoodSwatch[] | null;
    pacing_preference: string | null;
    top_themes: string[] | null;
    top_tags: string[] | null;
    ai_model_version: string | null;
    token_cost: number | null;
    generated_at: string;
    created_at: string;
    updated_at: string;
}

