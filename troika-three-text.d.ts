declare module 'troika-three-text' {
  export function configureTextBuilder(config: {
    unicodeFontsURL?: string | null
    [key: string]: unknown
  }): void
}
