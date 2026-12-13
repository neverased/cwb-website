// Editorial context for the published test. The title, excerpt, body and cover
// shown on the note itself belong to the author in Payload.
export const jellyfinNote = {
  slug: "jellyfin-qnap-hardware-acceleration-rockchip-rkmpp",
  imagePath: "/og/notes-jellyfin.png",
  imageAlt:
    "H.264 on QNAP TS-AI642. RKMPP decodes, RGA scales and RKMPP encodes.",
  service: "multimedia",
  title: "Jellyfin Hardware Acceleration on QNAP TS-AI642",
  description:
    "How I identified the RK3588 devices, checked RKMPP and RGA with FFmpeg and found out why renderD129 belongs to the NPU.",
  result: "I verified H.264 decoding, scaling and encoding in the container.",
  limits: "Client playback and HDR tone mapping still need separate checks.",
  playbackHeading: "Follow up with playback through a client",
} as const;
