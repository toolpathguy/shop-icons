// README sections. Every icon in svg/ must appear in exactly one group (checked by tests).
export const GROUPS: ReadonlyArray<{ title: string; icons: readonly string[] }> = [
  {
    title: 'Cutting tools',
    icons: [
      'end-mill', 'ball-end-mill', 'bull-nose', 'drill', 'center-drill', 'reamer', 'tap', 'chamfer-mill', 'face-mill',
      'thread-mill', 't-slot-cutter', 'insert', 'turning-tool', 'grooving-tool', 'threading-tool', 'boring-bar', 'tools'
    ]
  },
  { title: 'Holding the tool', icons: ['holder', 'er-collet', 'stickout', 'assembly', 'tool-life'] },
  { title: 'Shop', icons: ['stock', 'part', 'workholding', 'mill', 'lathe', 'trunnion', 'tool-crib'] },
  { title: 'Machine and setup', icons: ['probe', 'presetter', 'work-offset', 'spindle-speed', 'coolant'] },
  { title: 'Programming', icons: ['toolpath', 'nc-program', 'drawing', 'workflow', 'automation'] }
]
