/**
 * Fixture for buildAuthorNode(author?).
 *
 * The default author is the editorial team, which is an organisation: only a named human being may be a
 * Person. The "missing-required" case passes an author with an empty name, which the validator must flag.
 */
export const authorFixture = {
  builderName: 'buildAuthorNode',
  nodeType: 'Organization',
  alwaysEmits: true,
  // `input: undefined` → builder uses PRIMARY_AUTHOR default
  full: { input: undefined },
  missingRequired: {
    input: {
      kind: 'team' as const,
      slug: 'unknown',
      name: '',
      profileUrl: 'https://blog.vastucart.in/authors/unknown',
      jobTitle: '',
      bio: '',
      image: 'https://blog.vastucart.in/authors/unknown.jpg',
      knowsAbout: [],
      category: 'editorial' as const,
    },
  },
} as const;
