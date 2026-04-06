# Registry Quick Guide

Flow:
`data.blocks[] -> InvitationBlockRenderer -> BLOCK_COMPONENTS[type] -> component`

Each block looks like:

```ts
{ id: "hero-secondary", type: "hero2", props: { ... } }
```

## Add `Hero2` in 6 steps

1. Create `components/shared/hero/Hero2.tsx`
2. Edit `components/shared/hero/registry/types.ts`
   - add `Hero2Props`
   - add `hero2: Hero2Props` in `HeroComponentPropsMap`
3. Edit `components/shared/hero/registry/index.tsx`
   - import `Hero2`
   - add `hero2: Hero2` in `HERO_COMPONENTS`
4. Edit `components/boost-registration/types.ts`
   - add `hero2: HeroComponentPropsMap["hero2"]` in `InvitationBlockPropsMap`
5. Edit `components/boost-registration/registry.tsx`
   - add `Hero2Block(props) => <HeroRenderer hero={{ type: "hero2", ...props }} />`
   - add `hero2: Hero2Block` in `BLOCK_COMPONENTS`
6. Edit `pages/event/boost-registration/Invitation/data.ts`
   - add block: `{ id, type: "hero2", props: { ... } }`

Rules:

- keep `type` string exact in all files
- use unique block `id`
- `blocks[]` order = render order
