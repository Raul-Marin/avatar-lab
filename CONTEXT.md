# Avatar Lab Context

## Purpose

Avatar Lab is a browser workshop for brand characters. Creators pick Popi or Coni, choose
one of twenty poses, then export a still drawing, a loading animation, or a tiny transition
icon.

## Ubiquitous language

### Avatar

A reusable character shipped as a folder of pose drawings. The current characters are Popi
and Coni.

### Pose

One of the twenty still drawings that belong to an Avatar. A Pose is selected, not edited.

### Recipe

How the selected Pose is exported: a still Pose, a Loader, or an Icon. Loader and Icon wrap
the same SVG file with a looping motion, speed and size.

### Selection

The currently chosen Avatar, Pose and Recipe. It is persisted in browser local storage.

## Invariants

- The lab never constructs geometry. It only displays and wraps the SVG files under
  `public/brand/`.
- Every Avatar exposes the same twenty pose ids (`01`–`20`) so switching character keeps the pose.
- Live preview always shows the selected file. There is no unsaved draft.
- Loader and Icon exports keep the original paths and add SMIL motion around them.

## Architecture boundaries

- Catalog data, recipe parsing and SVG wrapping live in framework-independent TypeScript modules.
- `features/picker/PickerApp.tsx` owns the visible UI.
- Pose exports read the selected SVG file. Loader and Icon exports wrap that file.

## Current persistence

The selected avatar, pose, mode, motion, speed and size are persisted in browser local storage.
There is no remote backend in this repository.
