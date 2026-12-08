// README sections. Every icon in svg/ must appear in exactly one group (checked by tests).
export const GROUPS: ReadonlyArray<{ title: string; icons: readonly string[] }> = [
  {
    title: 'Cutting tools',
    icons: ['end-mill', 'ball-end-mill', 'drill', 'tap', 'chamfer-mill', 'face-mill', 'thread-mill', 'insert', 'turning-tool', 'boring-bar', 'tools']
  },
  { title: 'Holding the tool', icons: ['holder', 'er-collet', 'stickout', 'assembly'] },
  { title: 'Shop', icons: ['stock', 'workholding', 'mill', 'lathe', 'tool-crib'] },
  { title: 'Software', icons: ['workflow', 'automation'] }
]
