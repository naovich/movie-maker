# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Movie Maker is an AI-powered web application for creating images, videos, and storyboards. The project is designed to generate visual content using AI models, with a progression from frontend-only to full-stack with database persistence.

## Development Phases

The project follows a phased approach:

0. **Phase 0**: UI/UX Prototype (current phase)
   - Build complete interface with all tabs and components
   - No AI integration, no real functionality
   - Purpose: Visual mockup to see overall application structure
   - Like Figma but with actual React components
   - All forms, buttons, and navigation functional for demonstration

1. **Phase 1**: Frontend-only implementation with AI integration
   - All functionality runs client-side, direct AI model calls
   - Connect forms to AI models for actual generation
   - Import/Export JSON + images
   - No database persistence

2. **Phase 2**: Add NestJS backend with Prisma in-memory storage
   - Backend NestJS with hexagonal architecture
   - Prisma with in-memory storage
   - API endpoints for AI model calls

3. **Phase 3**: PostgreSQL database in Docker containers
   - Persistent database storage
   - Migration from in-memory to PostgreSQL

4. **Phase 4**: Full dockerization with Docker Swarm for deployment
   - Complete Docker setup
   - Production deployment with orchestration

## Technology Stack

- **Frontend**: React, Zustand (state management), shadcn-ui, Tailwind CSS, Vitest
- **Backend** (future): NestJS with hexagonal architecture (modular)
- **Database** (future): Prisma with PostgreSQL
- **Testing**: Vitest
- **Tooling**: Husky for Git hooks

## Core Architecture

### Type System Hierarchy

The application is built around a hierarchical type system in the `/type` directory:

#### Top-Level Entities

- **Project** ([type/project.ts](type/project.ts)) - Container for a creative project with a Universe
  - Contains: `Universe` with visual style definitions

- **Story** ([type/story.ts](type/story.ts)) - Narrative structure containing scenes
  - Contains: Array of `Scene` objects

- **Storyboard** ([type/storyboard.ts](type/storyboard.ts)) - Sequence of videos for visual storytelling
  - Contains: Array of `Video` objects

#### Content Building Blocks

- **Scene** ([type/scene.ts](type/scene.ts)) - Single narrative unit
  - Contains: One `Video`

- **Video** ([type/video.ts](type/video.ts)) - Extends `Image` with audio and dialogue
  - Extends: `Image` interface
  - Adds: `Sound`, `DialogueLine[]`, optional start/end images, generation parameters
  - Key feature: Can be generated from 0, 1, or 2 input images

- **Image** ([type/image.ts](type/image.ts)) - Base visual content unit
  - Contains: `Environment`, `Camera`, `CharacterInScene[]`
  - Defines: Location, time, mood, character count

#### Supporting Elements

- **Character** ([type/personne.ts](type/personne.ts)) - Detailed character definitions
  - Includes: Physical traits, psychology, clothing sets, voice profile, reference photos
  - Features: Character relations, immutable traits for consistency

- **Environment** ([type/environment.ts](type/environment.ts)) - Scene atmosphere and lighting
  - Defines: Weather, season, atmosphere, lighting (source, effect, placement, color temperature)

- **Camera** ([type/camera.ts](type/camera.ts)) - Cinematography parameters
  - Includes: Lens type, aperture, bokeh, angle, movement, style, color grading
  - Supports: Professional cinema cameras (ARRI, RED, Sony Venice)

- **Sound** ([type/sound.ts](type/sound.ts)) - Audio styling for scenes

### Key Relationships

```
Project → Universe (style definition)

Story → Scene[] → Video → Image
                    ↓
                  Sound
                  DialogueLine[]

Storyboard → Video[] → Image
                ↓
              Sound

Image → Environment (lighting, weather, atmosphere)
     → Camera (cinematography settings)
     → CharacterInScene[] → Character (from library)

Character → CharacterPhysical
         → CharacterPsychology
         → ClothingSet[]
         → VoiceProfile
```

## Application Structure

The application has three main tabs:

### 1. Image Creation Tab
Form-based interface for creating AI-generated images
- Forms map to Image interface properties with grouped sections
- **Random generation button**: Auto-fill all fields with random valid values
- **AI enhancement button**: Use AI to improve/enhance existing prompt parameters
- **Actions**: Copy JSON, export JSON, generate image from JSON
- Auto-save generated images to library
- **Phase 1**: Direct AI model calls from frontend

### 2. Video Creation Tab
Similar to image creation with additional video-specific properties
- Form extends Image interface + Video-specific props (Sound, DialogueLine, SceneGeneration)
- **Key feature**: Supports 3 generation modes:
  - **0 images**: Pure text-to-video generation
  - **1 image**: Video from start image OR end image (user specifies)
  - **2 images**: Interpolation between start and end images
- **Dialogue & Voice**: Instructions embedded in JSON prompt for AI model to generate voices during video generation

### 3. Storyboard Creation Tab
Multi-tab workspace for complete project management

#### Sub-tab 1: Project Configuration
- Create and configure Project with Universe (global visual style)
- Set project-wide parameters

#### Sub-tab 2: Characters & Locations Library
- Manage character and location reference images
- Import external images or select from library
- Images from Tab 1 (Image Creation) automatically added here
- Tag and filter system

#### Sub-tab 3: Storyboard Editor
- **Layout**: Left panel + center canvas + right panel
- **Workflow**:
  - Start with empty slots for images
  - Add images from library or import directly
  - Arrange images horizontally (scenes on same timeline row)
  - Stack multiple storyboard rows vertically
  - Generate videos between 2 images (interpolation)
  - Import pre-generated videos and place between images
- **Primary focus**: Image sequencing first, video generation second

## State Management

Zustand handles state with a file-system-like object structure for managing projects, images, videos, and storyboards.

## Data Persistence Strategy

- **Current (Phase 1)**: Import/export JSON only
- **Phase 2**: Prisma with in-memory storage
- **Phase 3**: PostgreSQL database

## Library Organization

Images and assets are organized in a library system:
- Generated images automatically added to library
- **Tag system**: Custom tags for categorization
- **Filters available**:
  - By character
  - By location/place
  - By scene
  - By project
  - Custom categories
- **Default organization**: By scene
- Support for importing external assets
- Character reference photos stored separately

## Language Support

Multi-language support via `LangCode` type: `'fr' | 'en' | 'es' | 'ar' | 'zh'`

## Visual Style System

Comprehensive visual styles defined in [type/project.ts](type/project.ts):
- Photorealistic (hyperrealistic, realistic)
- Illustrated (cartoon, anime, sketch)
- 3D render styles (low poly, pixel art)
- Art movements (impressionism, surrealism, cubism, pop art)
- Genre styles (cyberpunk, steampunk, noir, fantasy, sci-fi)
- Traditional media (oil painting, watercolor, pencil drawing)

## AI Model System

The application is **AI-agnostic** - users can choose which AI models to use:
- **Image generation**: Stable Diffusion, DALL-E, Midjourney API, etc.
- **Video generation**: Runway, Pika, Stable Video Diffusion, etc.
- **Prompt enhancement**: GPT, Claude, or other LLMs
- **Text-to-Speech**: Voice generation integrated in video generation prompts

Models are called directly from the frontend in Phase 1, then through NestJS API in later phases.

## Error Handling

- **Toast notifications**: Small window appears bottom-right for a few seconds
- **Error actions**:
  - Display error message
  - Retry button to re-run generation
  - Option to modify parameters before retry

## Import/Export

- **Export capabilities**:
  - Complete project as JSON
  - Generated images as PNG/JPG
  - Database storage (Phases 2-3)
- **Import capabilities**:
  - Import project JSON files
  - Import external images into library
- **Important**: No video export - videos are generated on-demand only

## Important Implementation Notes

- **Storyboard workflow**: Primary focus is image sequencing. Videos can be generated between images afterward using interpolation
- **Video extends Image**: The `Video` interface extends `Image` and can represent either a static image (`imageOnly: true` in SceneGeneration) or an actual video
- **Video Generation modes**:
  - 0 images: Pure text-to-video
  - 1 image: Either `startImage: true` OR `endImage: true` (user chooses)
  - 2 images: Both `startImage: true` AND `endImage: true` (interpolation)
- **Character Consistency**: Use `immutableTraits` in `CharacterPhysical` to ensure consistent character appearance across scenes
- **Scene vs Storyboard**: Scene contains exactly one Video; Storyboard contains multiple Videos
- **Dialogue & Voice**: `DialogueLine` data is embedded in the JSON prompt sent to the AI model, which generates the voices as part of video generation
- **Story structure**: The `Story` interface provides narrative organization with synopsis and scenes, complementing the visual-focused `Storyboard`
