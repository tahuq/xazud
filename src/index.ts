// misor: alias fix
export const VERSION = "0.3.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: misor FILE");
    return 2;
  }
  return 0;
}
