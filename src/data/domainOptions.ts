/* eslint-disable sonarjs/no-duplicate-string -- Repeated labels are intentional, independent domain catalog entries. */
import type { CameraAngleType, CameraStyleType, CameraType, ColorGradingType, MovementType } from "../../type/camera";
import type { AtmosphereType, LocationType, SeasonType, WeatherType } from "../../type/environment";
import type { ArtisticStyleType, AspectRatioType, MoodType, PeopleCountType, TimeOfDayType } from "../../type/image";
import type { ActionType, LookingAt, MoodExpression } from "../../type/image";
import type { AgeExact, EthnicityType, GenderType, HairColor, HairLength, HairStyle, HairType } from "../../type/personne";
import type { LocationType as PlaceType } from "../../type/location";
import type { VisualStyleType } from "../../type/project";
import type { SoundStyleType } from "../../type/sound";

export interface DomainOption<T extends string> { value: T; label: string }
const option = <T extends string>(value: T, label: string): DomainOption<T> => ({ value, label });

export const ARTISTIC_STYLE_OPTIONS = [
  option("unspecified", "Non spécifié"), option("photorealistic", "Photoréaliste"), option("cinematic", "Cinématique"),
  option("illustration", "Illustration"), option("anime", "Anime"), option("cartoon", "Cartoon"), option("3d_render", "Rendu 3D"),
  option("oil_painting", "Peinture à l'huile"), option("watercolor", "Aquarelle"), option("sketch", "Esquisse"),
  option("comic_book", "Bande dessinée"), option("pixel_art", "Pixel art"), option("low_poly", "Low poly"),
  option("isometric", "Isométrique"), option("other", "Autre"),
] as const satisfies readonly DomainOption<ArtisticStyleType>[];

export const ASPECT_RATIO_OPTIONS = [
  option("unspecified", "Non spécifié"), option("1:1", "1:1 (Carré)"), option("4:3", "4:3 (Standard)"),
  option("16:9", "16:9 (Widescreen)"), option("21:9", "21:9 (Ultra-wide)"), option("9:16", "9:16 (Portrait)"),
  option("2.35:1", "2.35:1 (Cinémascope)"), option("3:2", "3:2 (Photo)"), option("other", "Autre"),
] as const satisfies readonly DomainOption<AspectRatioType>[];

export const COLOR_GRADING_OPTIONS = [
  option("unspecified", "Non spécifié"), option("cinematic_teal_orange", "Cinematic teal/orange"),
  option("vintage_film", "Vintage film"), option("bleach_bypass", "Bleach bypass"), option("monochrome_noir", "Monochrome noir"),
  option("sepia", "Sepia"), option("vibrant_saturated", "Vibrant saturé"), option("muted_desaturated", "Désaturé"), option("other", "Autre"),
] as const satisfies readonly DomainOption<ColorGradingType>[];

export const CAMERA_ANGLE_OPTIONS = [
  option("unspecified", "Non spécifié"), option("eye_level", "Niveau des yeux"), option("high_angle", "Plongée"),
  option("low_angle", "Contre-plongée"), option("dutch_angle_canted", "Dutch angle"), option("birds_eye_overhead", "Vue aérienne"),
  option("ground_level", "Niveau du sol"), option("worms_eye_nadiral", "Vue du sol"), option("other", "Autre"),
] as const satisfies readonly DomainOption<CameraAngleType>[];

export const CAMERA_TYPE_OPTIONS = [
  option("unspecified", "Non spécifié"), option("dslr", "DSLR"), option("smartphone", "Smartphone"), option("film_camera", "Caméra film"),
  option("drone", "Drone"), option("cinema_camera", "Caméra cinéma"), option("arri_alexa", "ARRI Alexa"), option("red_komodo", "RED Komodo"),
  option("sony_venice", "Sony Venice"), option("canon_c300", "Canon C300"), option("gopro", "GoPro"), option("other", "Autre"),
] as const satisfies readonly DomainOption<CameraType>[];

export const CAMERA_STYLE_OPTIONS = [
  option("unspecified", "Non spécifié"), option("handheld", "Caméra portée"), option("static", "Statique"), option("tracking", "Travelling"),
  option("panning", "Panoramique"), option("tilt", "Bascule"), option("crane", "Grue"), option("aerial", "Aérien"),
  option("first_person", "Première personne"), option("third_person", "Troisième personne"), option("slow_motion", "Ralenti"),
  option("timelapse", "Time-lapse"), option("macro", "Macro"), option("wide", "Large"), option("other", "Autre"),
] as const satisfies readonly DomainOption<CameraStyleType>[];

export const MOVEMENT_OPTIONS = [
  option("unspecified", "Non spécifié"), option("static", "Statique"), option("pan_left_right", "Panoramique horizontal"),
  option("tilt_up_down", "Panoramique vertical"), option("zoom_in_out", "Zoom"), option("dolly_track", "Dolly / Travelling"),
  option("crane_jib", "Grue"), option("rotate_clockwise", "Rotation horaire"), option("rotate_counter_clockwise", "Rotation antihoraire"),
  option("handheld", "Caméra portée"), option("steadicam", "Steadicam"), option("slow_motion", "Ralenti"),
  option("timelapse", "Time-lapse"), option("rotate_360", "Rotation 360°"), option("other", "Autre"),
] as const satisfies readonly DomainOption<MovementType>[];

export const LOCATION_OPTIONS = [
  option("unspecified", "Non spécifié"), option("interior", "Intérieur"), option("exterior", "Extérieur"), option("urban", "Urbain"),
  option("nature", "Nature"), option("aquatic", "Aquatique"), option("spatial", "Spatial"), option("other", "Autre"),
] as const satisfies readonly DomainOption<LocationType>[];

export const TIME_OPTIONS = [
  option("unspecified", "Non spécifié"), option("dawn_sunrise", "Aube / Lever du soleil"), option("morning", "Matin"),
  option("noon_midday", "Midi"), option("afternoon", "Après-midi"), option("golden_hour_evening", "Golden hour / Soirée"),
  option("dusk_sunset", "Crépuscule / Coucher du soleil"), option("twilight", "Crépuscule"), option("night_clear_sky", "Nuit claire"),
  option("night_starry", "Nuit étoilée"), option("night_full_moon", "Nuit pleine lune"), option("other", "Autre"),
] as const satisfies readonly DomainOption<TimeOfDayType>[];

export const PEOPLE_COUNT_OPTIONS = [
  option("unspecified", "Non spécifié"), option("none", "Aucun"), option("one", "1 personne"), option("two", "2 personnes"),
  option("three", "3 personnes"), option("four", "4 personnes"), option("five", "5 personnes"), option("six_ten", "6-10 personnes"), option("crowd", "Foule"),
] as const satisfies readonly DomainOption<PeopleCountType>[];

export const MOOD_OPTIONS = [
  option("unspecified", "Non spécifié"), option("happy", "Joyeux"), option("melancholic", "Mélancolique"), option("serene", "Serein"),
  option("dark", "Sombre"), option("tense", "Tendu"), option("romantic", "Romantique"), option("mysterious", "Mystérieux"),
  option("dramatic", "Dramatique"), option("energetic", "Énergique"), option("epic", "Épique"), option("peaceful", "Paisible"),
  option("scary", "Effrayant"), option("hopeful", "Plein d'espoir"), option("nostalgic", "Nostalgique"), option("other", "Autre"),
] as const satisfies readonly DomainOption<MoodType>[];

export const WEATHER_OPTIONS = [
  option("unspecified", "Non spécifié"), option("sunny", "Ensoleillé"), option("cloudy", "Nuageux"), option("overcast", "Couvert"),
  option("rain_light", "Pluie légère"), option("rain_heavy", "Pluie forte"), option("stormy", "Orageux"), option("snowy", "Neigeux"),
  option("foggy", "Brouillard"), option("misty", "Brumeux"), option("windy", "Venteux"), option("aurora_borealis", "Aurore boréale"), option("other", "Autre"),
] as const satisfies readonly DomainOption<WeatherType>[];

export const SEASON_OPTIONS = [
  option("unspecified", "Non spécifié"), option("spring", "Printemps"), option("summer", "Été"), option("autumn_fall", "Automne"),
  option("winter", "Hiver"), option("any_unspecified", "Indéfini"), option("other", "Autre"),
] as const satisfies readonly DomainOption<SeasonType>[];

export const ATMOSPHERE_OPTIONS = [
  option("unspecified", "Non spécifié"), option("clear", "Clair"), option("hazy", "Brumeux"), option("mysterious", "Mystérieux"),
  option("peaceful", "Paisible"), option("tense", "Tendu"), option("ethereal", "Éthéré"), option("gloomy", "Sombre"), option("other", "Autre"),
] as const satisfies readonly DomainOption<AtmosphereType>[];

export const GENDER_OPTIONS = [
  option("unspecified", "Non spécifié"), option("male", "Homme"), option("female", "Femme"),
] as const satisfies readonly DomainOption<GenderType>[];

export const AGE_OPTIONS = [
  option("unspecified", "Non spécifié"), option("birth", "Nouveau-né"), option("one_month", "1 mois"),
  option("three_months", "3 mois"), option("one_year", "1 an"), option("two_years", "2 ans"),
  option("three_years", "3 ans"), option("five_years", "5 ans"), option("seven_years", "7 ans"),
  option("ten_years", "10 ans"), option("twelve_years", "12 ans"), option("fourteen_years", "14 ans"),
  option("sixteen_years", "16 ans"), option("eighteen_years", "18 ans"), option("twenty_years", "20 ans"),
  option("twenty_five_years", "25 ans"), option("thirty_years", "30 ans"), option("thirty_five_years", "35 ans"),
  option("forty_years", "40 ans"), option("fifty_years", "50 ans"), option("sixty_years", "60 ans"),
  option("seventy_years", "70 ans"), option("eighty_years", "80 ans"), option("ninety_years", "90 ans"), option("other", "Autre"),
] as const satisfies readonly DomainOption<AgeExact>[];

export const ETHNICITY_OPTIONS = [
  option("unspecified", "Non spécifié"), option("caucasian", "Caucasien"), option("swedish", "Suédois"),
  option("slavic", "Slave"), option("spanish", "Espagnol"), option("latina_latino", "Latino/Latina"),
  option("north_african", "Afrique du Nord"), option("east_african", "Afrique de l'Est"),
  option("west_african", "Afrique de l'Ouest"), option("black_american", "Afro-américain"),
  option("mixed_black_caucasian", "Métisse noir-caucasien"), option("asian", "Asiatique"),
  option("indian", "Indien"), option("arab", "Arabe"), option("other", "Autre"),
] as const satisfies readonly DomainOption<EthnicityType>[];

export const HAIR_TYPE_OPTIONS = [
  option("unspecified", "Non spécifié"), option("straight", "Raides"), option("wavy", "Ondulés"),
  option("curly", "Bouclés"), option("coiled", "Crépus"), option("dreadlocks", "Dreadlocks"),
  option("braided", "Tressés"), option("other", "Autre"),
] as const satisfies readonly DomainOption<HairType>[];

export const HAIR_COLOR_OPTIONS = [
  option("unspecified", "Non spécifié"), option("black", "Noir"), option("dark_brown", "Brun foncé"),
  option("brown", "Brun"), option("light_brown", "Châtain clair"), option("blonde", "Blond"),
  option("ash_blonde", "Blond cendré"), option("strawberry_blonde", "Blond vénitien"), option("auburn", "Auburn"),
  option("red_natural", "Roux naturel"), option("ginger", "Roux vif"), option("grey", "Gris"), option("white", "Blanc"),
  option("blue_dark", "Bleu foncé"), option("blue_light", "Bleu clair"), option("pink", "Rose"), option("purple", "Violet"),
  option("green", "Vert"), option("teal", "Sarcelle"), option("orange", "Orange"), option("rainbow", "Arc-en-ciel"),
  option("silver", "Argent"), option("platinum_blonde", "Blond platine"), option("rose_gold", "Or rose"), option("other", "Autre"),
] as const satisfies readonly DomainOption<HairColor>[];

export const HAIR_LENGTH_OPTIONS = [
  option("unspecified", "Non spécifié"), option("bald", "Chauve"), option("shaved", "Rasé"), option("short", "Court"),
  option("medium_length", "Mi-long"), option("long", "Long"), option("very_long", "Très long"), option("other", "Autre"),
] as const satisfies readonly DomainOption<HairLength>[];

export const HAIR_STYLE_OPTIONS = [
  option("unspecified", "Non spécifié"), option("pixie_cut", "Pixie"), option("bob_cut", "Carré"), option("lob", "Lob"),
  option("shag", "Shag"), option("mullet", "Mullet"), option("mohawk", "Mohawk"), option("faux_hawk", "Faux hawk"),
  option("crew_cut", "Crew cut"), option("buzz_cut", "Buzz cut"), option("undercut", "Undercut"), option("fade", "Fade"),
  option("taper_cut", "Taper"), option("ponytail", "Queue de cheval"), option("bun", "Chignon"), option("top_knot", "Top knot"),
  option("pigtails", "Couettes"), option("cornrows", "Cornrows"), option("afro", "Afro"), option("messy", "Décoiffé"),
  option("slicked_back", "Plaqué en arrière"), option("other", "Autre"),
] as const satisfies readonly DomainOption<HairStyle>[];

export const EXPRESSION_OPTIONS = [
  option("unspecified", "Non spécifié"), option("happy", "Heureux"), option("sad", "Triste"), option("angry", "En colère"),
  option("surprised", "Surpris"), option("neutral", "Neutre"), option("thoughtful", "Pensif"), option("smiling", "Souriant"),
  option("laughing", "Riant"), option("crying", "Pleurant"), option("scared", "Effrayé"), option("confused", "Confus"),
  option("excited", "Excité"), option("serious", "Sérieux"), option("other", "Autre"),
] as const satisfies readonly DomainOption<MoodExpression>[];

export const ACTION_OPTIONS = [
  option("unspecified", "Non spécifié"), option("standing", "Debout"), option("sitting", "Assis"), option("walking", "Marchant"),
  option("running", "Courant"), option("talking", "Parlant"), option("looking_at_camera", "Regarde la caméra"),
  option("interacting_with_object", "Interagit avec un objet"), option("jumping", "Sautant"), option("dancing", "Dansant"),
  option("fighting", "Combattant"), option("waving", "Saluant"), option("thinking", "Pensant"), option("eating", "Mangeant"),
  option("drinking", "Buvant"), option("other", "Autre"),
] as const satisfies readonly DomainOption<ActionType>[];

export const LOOKING_OPTIONS = [
  option("unspecified", "Non spécifié"), option("looking_at_camera", "Regarde la caméra"),
  option("looking_away", "Regarde ailleurs"), option("looking_at_other_character", "Regarde un autre personnage"), option("other", "Autre"),
] as const satisfies readonly DomainOption<LookingAt>[];

export const PLACE_TYPE_OPTIONS = [
  option("interior", "🏠 Intérieur"), option("exterior", "🌳 Extérieur"), option("urban", "🏙️ Urbain"),
  option("nature", "🌲 Nature"), option("other", "📍 Autre"),
] as const satisfies readonly DomainOption<PlaceType>[];

export const PROJECT_STYLE_OPTIONS = [
  option("cinematic", "Cinématique"), option("photorealistic", "Photoréaliste"), option("anime", "Anime"),
  option("cartoon", "Cartoon"), option("render_3d", "Rendu 3D"), option("illustration", "Illustration"),
  option("noir", "Film noir"), option("vintage", "Vintage"), option("fantasy", "Fantasy"), option("sci_fi", "Science-fiction"),
] as const satisfies readonly DomainOption<VisualStyleType>[];

export const SOUND_STYLE_OPTIONS = [
  option("unspecified", "Non spécifié"), option("ambient", "Ambiant"), option("orchestral", "Orchestral"),
  option("electronic", "Électronique"), option("vocal", "Vocal"), option("cinematic", "Cinématique"),
  option("natural", "Naturel"), option("minimal", "Minimal"), option("dramatic", "Dramatique"),
  option("melancholic", "Mélancolique"), option("suspenseful", "Suspense"), option("other", "Autre"),
] as const satisfies readonly DomainOption<SoundStyleType>[];
