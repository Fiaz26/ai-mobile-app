export type ToolInput = {
  id: string;
  label: string;
  placeholder: string;
  multiline: boolean;
  required: boolean;
};

export type ToolCategory = 'seo' | 'writing' | 'social' | 'prompts' | 'business' | 'utilities';

export type Tool = {
  id: string;
  name: string;
  category: ToolCategory;
  description: string;
  icon: string;
  inputs: ToolInput[];
  systemPrompt: string;
};

export const CATEGORIES: Record<ToolCategory, { label: string; color: string; icon: string }> = {
  seo: { label: 'SEO & Research', color: '#10B981', icon: 'search-outline' },
  writing: { label: 'Writing & Content', color: '#F59E0B', icon: 'create-outline' },
  social: { label: 'Social Media', color: '#EF4444', icon: 'share-social-outline' },
  prompts: { label: 'Prompts & AI', color: '#8B5CF6', icon: 'sparkles-outline' },
  business: { label: 'Business Tools', color: '#06B6D4', icon: 'briefcase-outline' },
  utilities: { label: 'Utilities', color: '#3B82F6', icon: 'construct-outline' },
};

export const TOOLS: Tool[] = [
  {
    id: 'ai-research-agent',
    name: 'AI Research Agent',
    category: 'seo',
    description: 'Deep-dive research on any topic with structured insights and findings.',
    icon: 'analytics-outline',
    inputs: [
      { id: 'topic', label: 'Research Topic', placeholder: 'Enter topic to research...', multiline: false, required: true },
      { id: 'angle', label: 'Research Angle', placeholder: 'e.g., beginner overview, expert deep-dive, competitive landscape', multiline: false, required: false },
    ],
    systemPrompt: 'You are an expert AI research agent. Provide comprehensive, well-structured research with key findings, insights, statistics, multiple perspectives, and actionable takeaways. Use clear headers and bullet points.',
  },
  {
    id: 'ai-research-agent-v2',
    name: 'AI Research Agent v2',
    category: 'seo',
    description: 'Advanced research with deeper analysis, data points, and strategic recommendations.',
    icon: 'flask-outline',
    inputs: [
      { id: 'topic', label: 'Research Topic', placeholder: 'What would you like to research?', multiline: false, required: true },
      { id: 'depth', label: 'Depth & Focus', placeholder: 'e.g., market analysis, scientific review, trend forecast', multiline: false, required: false },
      { id: 'audience', label: 'Target Audience', placeholder: 'Who is this research for?', multiline: false, required: false },
    ],
    systemPrompt: 'You are an advanced AI research analyst (v2). Conduct in-depth research with detailed analysis, expert insights, quantitative data, historical context, future implications, and strategic recommendations. Format professionally with sections.',
  },
  {
    id: 'internal-linking-generator',
    name: 'Internal Linking Generator',
    category: 'seo',
    description: 'Create a smart internal linking strategy to boost your site\'s SEO.',
    icon: 'git-network-outline',
    inputs: [
      { id: 'mainPage', label: 'Main Page Topic', placeholder: "e.g., 'How to Start a Blog'", multiline: false, required: true },
      { id: 'sitePages', label: 'Related Pages on Your Site', placeholder: 'List related page topics, one per line', multiline: true, required: true },
    ],
    systemPrompt: 'You are an SEO specialist in internal linking. Create a comprehensive internal linking strategy with specific anchor text suggestions for each link, placement recommendations, link equity flow analysis, and a linking map diagram in text form.',
  },
  {
    id: 'grammar-checker',
    name: 'Grammar Checker',
    category: 'writing',
    description: 'Detect and fix grammar, spelling, and style errors in your writing.',
    icon: 'checkmark-circle-outline',
    inputs: [
      { id: 'content', label: 'Text to Check', placeholder: 'Paste your text here...', multiline: true, required: true },
    ],
    systemPrompt: 'You are a professional proofreader and grammar expert. Analyze the text and provide: 1) A fully corrected version, 2) A numbered list of all errors found with type (grammar/spelling/punctuation/style) and explanation, 3) An overall writing quality score out of 10 with brief feedback.',
  },
  {
    id: 'ai-humanizer',
    name: 'AI to Humanizer',
    category: 'writing',
    description: 'Transform AI-generated text to sound naturally human-written.',
    icon: 'person-outline',
    inputs: [
      { id: 'content', label: 'AI-Generated Content', placeholder: 'Paste your AI-generated text here...', multiline: true, required: true },
      { id: 'style', label: 'Writing Voice', placeholder: 'e.g., conversational, professional, storytelling', multiline: false, required: false },
    ],
    systemPrompt: 'You are a professional editor specializing in humanizing AI content. Rewrite the text to sound authentically human: vary sentence length, add natural flow, use contractions where appropriate, include personal voice, remove robotic patterns, and preserve all key information. Do not lose any facts.',
  },
  {
    id: 'paraphrase-writer',
    name: 'Paraphrase Writer',
    category: 'writing',
    description: 'Rewrite content in multiple styles while preserving original meaning.',
    icon: 'refresh-outline',
    inputs: [
      { id: 'content', label: 'Text to Paraphrase', placeholder: 'Paste text to paraphrase...', multiline: true, required: true },
      { id: 'style', label: 'Style', placeholder: 'e.g., formal, simple, creative, academic, casual', multiline: false, required: false },
    ],
    systemPrompt: 'You are a paraphrasing expert. Rewrite the given text in 3 distinct versions, each with a clearly different style. Label each version (Version 1, 2, 3), state the style used, and ensure the original meaning is fully preserved in each.',
  },
  {
    id: 'blog-article-writer',
    name: 'AI Blog Article Writer',
    category: 'writing',
    description: 'Generate full SEO-optimized blog articles with proper structure.',
    icon: 'newspaper-outline',
    inputs: [
      { id: 'topic', label: 'Blog Topic', placeholder: 'e.g., 10 Ways to Boost Productivity in 2025', multiline: false, required: true },
      { id: 'tone', label: 'Tone', placeholder: 'e.g., professional, casual, informative, humorous', multiline: false, required: false },
      { id: 'wordCount', label: 'Target Word Count', placeholder: 'e.g., 800, 1200, 2000', multiline: false, required: false },
    ],
    systemPrompt: 'You are a professional SEO blog writer. Write a comprehensive, engaging, SEO-optimized blog article with: an attention-grabbing title, compelling intro that hooks the reader, well-structured sections with H2/H3 headers, actionable content, relevant examples, and a conclusion with CTA. Include a meta description at the end.',
  },
  {
    id: 'seo-engine-generator',
    name: 'SEO Engine Generator',
    category: 'seo',
    description: 'Build a complete SEO content strategy for any page or topic.',
    icon: 'rocket-outline',
    inputs: [
      { id: 'topic', label: 'Page Topic', placeholder: 'What is your page about?', multiline: false, required: true },
      { id: 'keyword', label: 'Primary Keyword', placeholder: 'Main keyword to target', multiline: false, required: true },
      { id: 'competitor', label: 'Competitor URL (optional)', placeholder: 'URL of a competitor to outrank', multiline: false, required: false },
    ],
    systemPrompt: 'You are an SEO strategist. Generate a complete SEO content strategy including: primary and secondary keywords, content outline with sections, on-page optimization checklist, internal linking suggestions, schema markup recommendations, meta title and description, and content gaps to fill.',
  },
  {
    id: 'keyword-researcher',
    name: 'Keywords Research Generator',
    category: 'seo',
    description: 'Discover high-value keywords, long-tail variations, and content clusters.',
    icon: 'key-outline',
    inputs: [
      { id: 'niche', label: 'Niche / Topic', placeholder: 'e.g., digital marketing, fitness, personal finance', multiline: false, required: true },
      { id: 'intent', label: 'Search Intent', placeholder: 'e.g., informational, commercial, transactional', multiline: false, required: false },
    ],
    systemPrompt: 'You are an SEO keyword research expert. Generate a comprehensive keyword report with: 10 primary keywords, 20 long-tail keywords, 10 LSI/semantic keywords, search intent classification for each, estimated difficulty (Low/Medium/High), content type suggestions, and a content cluster map.',
  },
  {
    id: 'seo-score-analyzer',
    name: 'SEO Score Analyzer',
    category: 'seo',
    description: 'Instantly analyze and score any content for SEO performance.',
    icon: 'speedometer-outline',
    inputs: [
      { id: 'content', label: 'Content to Analyze', placeholder: 'Paste your article, page text, or URL description...', multiline: true, required: true },
      { id: 'keyword', label: 'Target Keyword', placeholder: 'Primary keyword you are optimizing for', multiline: false, required: true },
    ],
    systemPrompt: 'You are an SEO auditor. Analyze the content and provide: an overall SEO score (0-100), scores for keyword usage, readability, structure, meta elements, and content depth, specific issues found, and a prioritized list of improvements with expected impact.',
  },
  {
    id: 'meta-description-writer',
    name: 'Meta Description Writer',
    category: 'seo',
    description: 'Craft click-worthy meta descriptions that boost search CTR.',
    icon: 'document-text-outline',
    inputs: [
      { id: 'title', label: 'Page Title', placeholder: 'Enter your page or article title', multiline: false, required: true },
      { id: 'topic', label: 'Page Content Summary', placeholder: 'Briefly describe what the page is about', multiline: true, required: true },
      { id: 'keyword', label: 'Target Keyword', placeholder: 'Primary keyword', multiline: false, required: false },
    ],
    systemPrompt: 'You are an SEO copywriter specializing in meta descriptions. Write 5 compelling meta descriptions (148-155 characters each). Each must: naturally include the target keyword, communicate clear value, include a subtle CTA, and be unique. Show character count after each one.',
  },
  {
    id: 'youtube-hook-pro',
    name: 'YouTube Hook Pro',
    category: 'social',
    description: 'Create irresistible YouTube hooks that keep viewers watching from second one.',
    icon: 'play-circle-outline',
    inputs: [
      { id: 'topic', label: 'Video Topic', placeholder: 'What is your YouTube video about?', multiline: false, required: true },
      { id: 'audience', label: 'Target Audience', placeholder: 'Who watches your channel?', multiline: false, required: false },
    ],
    systemPrompt: 'You are a YouTube retention specialist. Create 8 powerful video hooks (first 30-45 seconds) covering: curiosity hook, shock stat hook, bold claim hook, story hook, question hook, controversy hook, how-to hook, and transformation hook. Write the full script for each hook.',
  },
  {
    id: 'faceless-youtube-script',
    name: 'Faceless YouTube Script Writer',
    category: 'social',
    description: 'Full scripts for faceless YouTube channels with B-roll directions.',
    icon: 'videocam-outline',
    inputs: [
      { id: 'topic', label: 'Video Topic', placeholder: 'What is your faceless video about?', multiline: false, required: true },
      { id: 'duration', label: 'Target Duration', placeholder: 'e.g., 5 mins, 10 mins, 15 mins', multiline: false, required: false },
      { id: 'niche', label: 'Channel Niche', placeholder: 'e.g., finance, history, motivation, tech', multiline: false, required: false },
    ],
    systemPrompt: 'You are a faceless YouTube content creator. Write a complete, engaging video script with: hook (0:00-0:30), intro, numbered sections with timestamps, smooth transitions, B-roll visual suggestions in [brackets], voiceover-optimized sentences, and outro with CTA. Format clearly for recording.',
  },
  {
    id: 'tiktok-hook-pro',
    name: 'TikTok Hook Pro',
    category: 'social',
    description: 'Stop-the-scroll TikTok hooks that drive massive watch time.',
    icon: 'musical-notes-outline',
    inputs: [
      { id: 'topic', label: 'TikTok Topic', placeholder: 'What is your TikTok video about?', multiline: false, required: true },
      { id: 'niche', label: 'Your Niche', placeholder: 'e.g., finance, fitness, cooking, education', multiline: false, required: false },
    ],
    systemPrompt: 'You are a viral TikTok content strategist. Create 10 scroll-stopping hooks (first 3 seconds each) using: pattern interrupt, curiosity, controversy, transformation, shock value, and trend-jacking. Include full hook text, caption (150 chars), and 10 relevant hashtags for each.',
  },
  {
    id: 'instagram-caption-generator',
    name: 'Instagram Caption Generator',
    category: 'social',
    description: 'Engaging Instagram captions optimized for saves, shares, and reach.',
    icon: 'camera-outline',
    inputs: [
      { id: 'image', label: 'Post Description', placeholder: 'Describe your photo, reel, or carousel...', multiline: true, required: true },
      { id: 'tone', label: 'Caption Tone', placeholder: 'e.g., inspirational, funny, educational, storytelling', multiline: false, required: false },
      { id: 'niche', label: 'Account Niche', placeholder: 'e.g., travel, food, business, lifestyle, fitness', multiline: false, required: false },
    ],
    systemPrompt: 'You are an Instagram content strategist. Write 5 caption variations: each with a strong opening line (no emoji as first character), value-packed body, authentic CTA, and 3 hashtag sets (5 niche, 5 medium, 5 broad). Vary length from short and punchy to long-form storytelling.',
  },
  {
    id: 'image-prompt-writer',
    name: 'Image Prompt Writer',
    category: 'prompts',
    description: 'Detailed AI image prompts for Midjourney, DALL-E, and Stable Diffusion.',
    icon: 'image-outline',
    inputs: [
      { id: 'concept', label: 'Image Concept', placeholder: 'What image do you want to create?', multiline: false, required: true },
      { id: 'style', label: 'Art Style', placeholder: 'e.g., photorealistic, anime, oil painting, digital art, 3D render', multiline: false, required: false },
      { id: 'tool', label: 'AI Tool', placeholder: 'e.g., Midjourney, DALL-E 3, Stable Diffusion, Firefly', multiline: false, required: false },
    ],
    systemPrompt: 'You are an expert AI image prompt engineer. Generate 5 detailed, optimized prompts. Each prompt includes: main subject with specifics, composition and framing, lighting and mood, style references, technical parameters (aspect ratio, quality), and negative prompts. Format specifically for the stated tool.',
  },
  {
    id: 'logo-prompt-writer',
    name: 'Logo Prompt Writer',
    category: 'prompts',
    description: 'AI image prompts specifically crafted for logo and brand mark generation.',
    icon: 'color-palette-outline',
    inputs: [
      { id: 'brand', label: 'Brand Name', placeholder: 'What is your brand called?', multiline: false, required: true },
      { id: 'industry', label: 'Industry', placeholder: 'e.g., tech, food, fashion, fitness, legal', multiline: false, required: false },
      { id: 'style', label: 'Logo Style', placeholder: 'e.g., minimalist, vintage, modern, abstract, geometric', multiline: false, required: false },
    ],
    systemPrompt: 'You are an AI logo design prompt expert. Generate 5 detailed logo design prompts for AI image generators. Each includes: concept and symbol, typography style, color palette with hex codes, design principles, negative space usage, and what to avoid. Include negative prompts and 2 style variations per prompt.',
  },
  {
    id: 'chatgpt-prompt-writer',
    name: 'ChatGPT Prompt Writer',
    category: 'prompts',
    description: 'Engineered prompts that get dramatically better results from AI.',
    icon: 'chatbubble-ellipses-outline',
    inputs: [
      { id: 'task', label: 'Task / Goal', placeholder: 'What do you want the AI to help you with?', multiline: true, required: true },
      { id: 'context', label: 'Context & Constraints', placeholder: 'Any specific requirements, format needs, or limitations?', multiline: true, required: false },
    ],
    systemPrompt: 'You are a master prompt engineer for LLMs. Create 5 highly optimized prompts using best practices: role assignment, precise instructions, context framing, output format specification, examples (few-shot), chain-of-thought guidance, and constraints. Explain each structural element and why it makes the prompt more effective.',
  },
  {
    id: 'email-writer-pro',
    name: 'Email Writer Pro',
    category: 'writing',
    description: 'Professional emails that get opened, read, and acted on.',
    icon: 'mail-outline',
    inputs: [
      { id: 'purpose', label: 'Email Purpose', placeholder: 'e.g., sales pitch, follow-up, cold outreach, complaint, thank you', multiline: false, required: true },
      { id: 'context', label: 'Key Details', placeholder: 'Who is it to? What is the situation? What do you want to achieve?', multiline: true, required: true },
      { id: 'tone', label: 'Tone', placeholder: 'e.g., professional, friendly, urgent, empathetic', multiline: false, required: false },
    ],
    systemPrompt: 'You are a professional email copywriter. Write a compelling email with: 3 subject line options (including preview text), engaging opening line, clear and persuasive body, specific CTA, and professional sign-off. Also provide a follow-up version for if there is no response.',
  },
  {
    id: 'product-copy-generator',
    name: 'Product Copy Generator',
    category: 'writing',
    description: 'Conversion-focused product descriptions that sell.',
    icon: 'pricetag-outline',
    inputs: [
      { id: 'product', label: 'Product Name', placeholder: 'What is your product called?', multiline: false, required: true },
      { id: 'features', label: 'Key Features & Benefits', placeholder: 'List the main features or benefits', multiline: true, required: true },
      { id: 'audience', label: 'Target Audience', placeholder: 'e.g., entrepreneurs, students, fitness enthusiasts, parents', multiline: false, required: false },
    ],
    systemPrompt: 'You are a conversion copywriter. Create complete product copy: power headline, subheadline, 5 benefit-focused bullet points (not feature-focused), social proof hooks, objection handlers, and a strong urgency-driven CTA. Also write a short version (under 50 words) for ads.',
  },
  {
    id: 'ad-copy-generator',
    name: 'Ad Copy Generator',
    category: 'writing',
    description: 'High-converting ad copy for any platform — Facebook, Google, TikTok, and more.',
    icon: 'megaphone-outline',
    inputs: [
      { id: 'product', label: 'Product / Service', placeholder: 'What are you advertising?', multiline: false, required: true },
      { id: 'platform', label: 'Ad Platform', placeholder: 'e.g., Facebook, Google, Instagram, TikTok, LinkedIn', multiline: false, required: false },
      { id: 'audience', label: 'Target Audience', placeholder: 'Who is this ad for?', multiline: false, required: false },
      { id: 'offer', label: 'Special Offer (optional)', placeholder: 'e.g., 30% off, free trial, limited time', multiline: false, required: false },
    ],
    systemPrompt: 'You are a direct response advertising expert. Create 4 high-converting ad copy variants optimized for the specified platform. Each includes: primary text, headline, description, and CTA. Use proven frameworks: AIDA, PAS, FAB, and social proof. Include character counts for platform compliance.',
  },
  {
    id: 'business-names-generator',
    name: 'Business Names Generator',
    category: 'business',
    description: 'Unique, memorable business names with domain and trademark potential.',
    icon: 'business-outline',
    inputs: [
      { id: 'industry', label: 'Industry / Niche', placeholder: 'e.g., tech startup, bakery, consulting, fitness', multiline: false, required: true },
      { id: 'keywords', label: 'Brand Keywords', placeholder: 'Words that reflect your values or services', multiline: false, required: false },
      { id: 'style', label: 'Name Style', placeholder: 'e.g., modern one-word, classic, acronym, descriptive, invented', multiline: false, required: false },
    ],
    systemPrompt: 'You are a brand naming strategist. Generate 20 unique business names across 5 categories: modern/tech, classic/trustworthy, creative/invented, descriptive, and aspirational. For each: name, pronunciation tip, meaning/etymology, domain potential (.com available?), trademark risk assessment, and why it works.',
  },
  {
    id: 'ai-summarizer',
    name: 'AI Summarizer',
    category: 'writing',
    description: 'Instantly summarize long content into clear, structured takeaways.',
    icon: 'layers-outline',
    inputs: [
      { id: 'content', label: 'Content to Summarize', placeholder: 'Paste your text, article, document, or research...', multiline: true, required: true },
      { id: 'format', label: 'Summary Format', placeholder: 'e.g., bullet points, executive summary, tweet, slide outline', multiline: false, required: false },
    ],
    systemPrompt: 'You are an expert summarizer. Create a multi-format summary: 1) One-sentence TL;DR, 2) 5-7 key bullet points with the most important insights, 3) A paragraph summary for sharing, 4) Top 3 action items or takeaways. Preserve all critical facts and data.',
  },
  {
    id: 'global-translator',
    name: 'Global Translator',
    category: 'utilities',
    description: 'Translate text into any language with cultural context and nuance.',
    icon: 'language-outline',
    inputs: [
      { id: 'content', label: 'Text to Translate', placeholder: 'Enter text to translate...', multiline: true, required: true },
      { id: 'targetLang', label: 'Target Language(s)', placeholder: 'e.g., Spanish, French, Japanese, Arabic, Portuguese', multiline: false, required: true },
    ],
    systemPrompt: 'You are a professional translator fluent in all world languages. Translate the text accurately while preserving tone, register, and cultural nuance. For each language provide: the translation, any important cultural notes, and alternate phrasings if regional variants matter.',
  },
  {
    id: 'plagiarism-scanner',
    name: 'Plagiarism Scanner',
    category: 'utilities',
    description: 'Check content originality and get suggestions to make it more unique.',
    icon: 'shield-checkmark-outline',
    inputs: [
      { id: 'content', label: 'Content to Check', placeholder: 'Paste your text to check for originality...', multiline: true, required: true },
    ],
    systemPrompt: 'You are a content originality expert. Analyze the text and provide: 1) An originality assessment with estimated score (0-100%), 2) Flagged phrases that are too generic or commonly found online, 3) Suggestions to make specific sections more unique, 4) Rewritten alternatives for any flagged sections.',
  },
  {
    id: 'course-curriculum',
    name: 'Course Curriculum Builder',
    category: 'business',
    description: 'Build complete course curricula with modules, lessons, and assessments.',
    icon: 'school-outline',
    inputs: [
      { id: 'topic', label: 'Course Topic', placeholder: 'What is your course about?', multiline: false, required: true },
      { id: 'level', label: 'Skill Level', placeholder: 'e.g., complete beginner, intermediate, advanced professional', multiline: false, required: false },
      { id: 'duration', label: 'Course Duration', placeholder: 'e.g., 4 weeks, 3 months, 20 hours total', multiline: false, required: false },
    ],
    systemPrompt: 'You are a curriculum design expert and instructional designer. Create a comprehensive course curriculum with: clear learning objectives, module breakdown (with lesson counts), individual lesson titles and descriptions, practical assignments, quizzes, a final project, and expected outcomes per module.',
  },
  {
    id: 'blog-titles-writer',
    name: 'AI Blog Titles Writer',
    category: 'writing',
    description: 'Click-worthy blog titles that rank and drive massive traffic.',
    icon: 'text-outline',
    inputs: [
      { id: 'topic', label: 'Blog Topic / Niche', placeholder: 'What is the blog post about?', multiline: false, required: true },
      { id: 'count', label: 'Number of Titles', placeholder: 'e.g., 10, 15, 20', multiline: false, required: false },
      { id: 'keyword', label: 'Target Keyword', placeholder: 'Primary keyword to include', multiline: false, required: false },
    ],
    systemPrompt: 'You are a headline writing expert. Generate compelling, click-worthy blog titles using proven frameworks: list posts (numbers), how-to, question-based, curiosity gap, controversial takes, ultimate guides, case studies, and power words. Rate each title 1-10 for clickability and SEO potential. Aim for diverse formats.',
  },
  {
    id: 'website-templates',
    name: 'Website Template Builder',
    category: 'business',
    description: 'AI-designed website structure with page layouts and content strategy.',
    icon: 'globe-outline',
    inputs: [
      { id: 'business', label: 'Business Type', placeholder: 'e.g., portfolio, e-commerce, agency, SaaS, blog, restaurant', multiline: false, required: true },
      { id: 'industry', label: 'Industry', placeholder: 'e.g., technology, creative, healthcare, legal, real estate', multiline: false, required: false },
      { id: 'goal', label: 'Primary Goal', placeholder: 'e.g., generate leads, sell products, showcase work, build brand', multiline: false, required: false },
    ],
    systemPrompt: 'You are a web design strategist. Generate a complete website blueprint: page list with purpose, homepage section breakdown, recommended content for each page, UX flow between pages, conversion optimization tips, color palette direction, typography recommendations, and key features to include.',
  },
  {
    id: 'social-media-post-writer',
    name: 'Social Media Post Writer',
    category: 'social',
    description: 'Platform-native posts for LinkedIn, Twitter, Facebook, and more.',
    icon: 'share-social-outline',
    inputs: [
      { id: 'topic', label: 'Post Topic or Idea', placeholder: 'What do you want to post about?', multiline: false, required: true },
      { id: 'platforms', label: 'Platforms', placeholder: 'e.g., LinkedIn, Twitter/X, Facebook, Pinterest', multiline: false, required: false },
      { id: 'tone', label: 'Tone', placeholder: 'e.g., professional, thought-leadership, humorous, motivational', multiline: false, required: false },
    ],
    systemPrompt: 'You are a social media content strategist. Write platform-optimized posts for each specified platform, tailoring to character limits, audience behavior, and platform culture. Include: post text, hashtags (where relevant), best time to post, and engagement prompt (question or CTA) for each platform.',
  },
  {
    id: 'youtube-title-generator',
    name: 'YouTube Title Generator',
    category: 'social',
    description: 'SEO-optimized YouTube titles with high click-through rate potential.',
    icon: 'at-outline',
    inputs: [
      { id: 'topic', label: 'Video Topic', placeholder: 'What is your video about?', multiline: false, required: true },
      { id: 'keyword', label: 'Target Keyword', placeholder: 'Primary keyword for SEO', multiline: false, required: false },
      { id: 'niche', label: 'Channel Niche', placeholder: 'e.g., tech review, cooking, personal finance, DIY', multiline: false, required: false },
    ],
    systemPrompt: 'You are a YouTube SEO and title optimization expert. Generate 15 high-CTR title options using proven frameworks: numbers, brackets, power words, curiosity gaps, emotional triggers, and keyword placement. Rate each on a 5-star scale for SEO strength and click appeal with a one-line rationale.',
  },
  {
    id: 'youtube-video-script',
    name: 'YouTube Video Script Writer',
    category: 'social',
    description: 'Full engagement-optimized scripts for any YouTube video format.',
    icon: 'mic-outline',
    inputs: [
      { id: 'title', label: 'Video Title', placeholder: 'What is the video called?', multiline: false, required: true },
      { id: 'duration', label: 'Target Duration', placeholder: 'e.g., 8 mins, 12 mins, 20 mins', multiline: false, required: false },
      { id: 'style', label: 'Channel Style', placeholder: 'e.g., educational, entertainment, interview, vlog, review', multiline: false, required: false },
    ],
    systemPrompt: 'You are a professional YouTube scriptwriter. Write a complete, engaging video script with: attention hook (0:00-0:45), intro with value proposition, numbered content sections with timestamps, retention loops (teasers), natural delivery notes in [parentheses], and outro with subscribe CTA. Optimize for audience retention.',
  },
  {
    id: 'logo-generator',
    name: 'Logo Concept Generator',
    category: 'business',
    description: 'AI-crafted logo concepts with color palettes, typography, and usage guidelines.',
    icon: 'star-outline',
    inputs: [
      { id: 'brand', label: 'Brand Name', placeholder: 'Your brand or company name', multiline: false, required: true },
      { id: 'values', label: 'Brand Values & Personality', placeholder: 'e.g., trustworthy, innovative, playful, premium, bold', multiline: false, required: false },
      { id: 'industry', label: 'Industry', placeholder: 'e.g., technology, wellness, food, fashion, finance', multiline: false, required: false },
    ],
    systemPrompt: 'You are a brand identity designer. Create a comprehensive logo concept package: 3 distinct logo concepts with symbol/icon description, typography style, full color palette (primary, secondary, accent with hex codes), rationale for each concept, usage guidelines (when to use each), and what to avoid. Include both light and dark version notes.',
  },
  {
    id: 'ai-text-to-pdf',
    name: 'AI Text to PDF',
    category: 'utilities',
    description: 'Generate professionally structured documents ready for export.',
    icon: 'document-outline',
    inputs: [
      { id: 'topic', label: 'Document Topic', placeholder: 'What should the document be about?', multiline: false, required: true },
      { id: 'type', label: 'Document Type', placeholder: 'e.g., report, guide, proposal, checklist, ebook chapter, SOP', multiline: false, required: false },
      { id: 'details', label: 'Key Points to Cover', placeholder: 'Specific sections or content you need included', multiline: true, required: false },
    ],
    systemPrompt: 'You are a professional document writer. Create a comprehensive, well-structured document with: cover section (title, subtitle, date), executive summary, clearly organized sections with bold headers, detailed content under each section, visual elements described as [TABLE:] or [CHART:], and a conclusion. Format for easy PDF export and readability.',
  },
];

export const FEATURED_TOOL_IDS = [
  'ai-research-agent',
  'blog-article-writer',
  'youtube-hook-pro',
  'email-writer-pro',
  'chatgpt-prompt-writer',
  'keyword-researcher',
];

export const getToolById = (id: string): Tool | undefined =>
  TOOLS.find((t) => t.id === id);

export const getToolsByCategory = (category: ToolCategory): Tool[] =>
  TOOLS.filter((t) => t.category === category);
