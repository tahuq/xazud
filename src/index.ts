// rahux: Accept guard checks for media types
export const VERSION = "0.3.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: rahux FILE");
    return 2;
  }
  return 0;
}
