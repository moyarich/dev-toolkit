// Keep package-scoped release tags compatible with workspace-tools.
export function releaseIdentity(pkg, version = pkg.manifest.version) {
  const packageName = pkg.manifest.name?.trim();
  const packageDirectory = pkg.directory
    .replace(/^\.\//, "")
    .replace(/\/$/, "");
  const resolvedVersion = version?.trim();

  if (!packageName) {
    throw new Error("Package name is required for release identity.");
  }
  if (!packageDirectory) {
    throw new Error("Package directory is required for release identity.");
  }
  if (!resolvedVersion) {
    throw new Error("Version is required for release identity.");
  }

  const tagScope = packageDirectory === "." ? packageName : packageDirectory;

  return {
    packageName,
    packageDirectory,
    version: resolvedVersion,
    tagName: `${tagScope}@${resolvedVersion}`,
    tagPrefix: `${tagScope}@`,
    releaseName: `${packageName} v${resolvedVersion}`,
  };
}
