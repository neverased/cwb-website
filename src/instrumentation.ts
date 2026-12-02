export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startContactQuarantineCleanup } = await import("./lib/contact");
    startContactQuarantineCleanup();
  }
}
