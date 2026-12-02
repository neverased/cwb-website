import { execFileSync } from "node:child_process";
import { userInfo } from "node:os";
import path from "node:path";

function windowsContactSubpath(profile: string, directory: string) {
  const relative = path.win32.relative(profile, directory);
  if (
    !relative ||
    path.win32.isAbsolute(relative) ||
    relative
      .split("\\")
      .some(
        (part) =>
          part === ".." ||
          /[. ]$|:/.test(part) ||
          /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part),
      )
  )
    throw new Error("Choose a dedicated directory inside the service profile");
  return relative;
}

// Node does not expose NTFS access rules or every kind of reparse point.
// Check the profile, each parent, and existing contact files before SQLite
// opens anything. New entries inherit the verified private directory ACL.
const inspectProfileStorage = String.raw`
$ErrorActionPreference = 'Stop'
$sidType = [System.Security.Principal.SecurityIdentifier]
$trusted = @([System.Security.Principal.WindowsIdentity]::GetCurrent().User.Value, 'S-1-5-18', 'S-1-5-32-544')
function Confirm-PrivateItem($p) {
  $item = Get-Item -LiteralPath $p -Force
  if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Reparse point' }
  $acl = Get-Acl -LiteralPath $p
  if ($trusted -notcontains $acl.GetOwner($sidType).Value) { throw 'Unexpected owner' }
  $rules = $acl.GetAccessRules($true, $true, $sidType)
  if (!$rules.Count) { throw 'Missing access rules' }
  foreach ($rule in $rules) {
    if ($rule.AccessControlType -ne 'Allow') { continue }
    if ($trusted -contains $rule.IdentityReference.Value) { continue }
    if ($rule.IdentityReference.Value -eq 'S-1-3-0' -and ($rule.PropagationFlags -band [Security.AccessControl.PropagationFlags]::InheritOnly)) { continue }
    throw 'Unexpected allowed principal'
  }
}
$p = $env:CWB_CONTACT_PROFILE
Confirm-PrivateItem $p
foreach ($component in $env:CWB_CONTACT_SUBPATH.Split('\')) {
  $p = [IO.Path]::Combine($p, $component)
  if (!(Test-Path -LiteralPath $p)) {
    if ($env:CWB_CONTACT_LEGACY) { throw 'Missing directory' }
    $null = [IO.Directory]::CreateDirectory($p)
  }
  Confirm-PrivateItem $p
}
foreach ($item in (Get-ChildItem -LiteralPath $p -Force)) {
  if ($env:CWB_CONTACT_LEGACY -and $item.Name -ne 'quarantine') { continue }
  if ($item.Name -in @('runtime', 'quarantine')) {
    Confirm-PrivateItem $item.FullName
    foreach ($child in (Get-ChildItem -LiteralPath $item.FullName -Force)) { Confirm-PrivateItem $child.FullName }
  } elseif ($item.Name -like 'contact-state.sqlite*') {
    try { Confirm-PrivateItem $item.FullName } catch {
      # SQLite can remove a transient journal between enumeration and ACL lookup.
      if ($item.Name -notin @('contact-state.sqlite-journal','contact-state.sqlite-wal','contact-state.sqlite-shm') -or (Test-Path -LiteralPath $item.FullName)) { throw }
    }
  }
}
`;

let verifiedDirectory: string | undefined;

export function prepareWindowsContactStorage(
  directory: string,
  legacy = false,
) {
  if (!legacy && verifiedDirectory === directory) return;
  const profile = userInfo().homedir;
  const relative = windowsContactSubpath(profile, directory);
  const systemRoot = process.env.SystemRoot;
  if (!systemRoot || !path.win32.isAbsolute(systemRoot))
    throw new Error("Windows system directory unavailable");
  try {
    execFileSync(
      path.join(
        systemRoot,
        "System32",
        "WindowsPowerShell",
        "v1.0",
        "powershell.exe",
      ),
      [
        "-NoLogo",
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        inspectProfileStorage,
      ],
      {
        windowsHide: true,
        timeout: 15_000,
        stdio: "ignore",
        env: {
          NODE_ENV: process.env.NODE_ENV,
          SystemRoot: systemRoot,
          USERPROFILE: profile,
          PSModulePath: path.join(
            systemRoot,
            "System32",
            "WindowsPowerShell",
            "v1.0",
            "Modules",
          ),
          CWB_CONTACT_PROFILE: profile,
          CWB_CONTACT_SUBPATH: relative,
          CWB_CONTACT_LEGACY: legacy ? "1" : "",
        },
      },
    );
  } catch {
    throw new Error(
      "Unsafe contact storage or unavailable Windows ACL verification",
    );
  }
  if (!legacy) verifiedDirectory = directory;
}
