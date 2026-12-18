# promo-video-generator (not installed by default)

This skill is kept in the animating-mascots repo on purpose. It is **not** linked into
`~/.claude/skills` or `.claude/skills`, so it does not load into every agent's context. Only
the few people who make promo videos need it.

To use it:

- **For one task:** tell your agent to read `skills/promo-video-generator/SKILL.md` and follow it.
- **To install it for yourself only:**

  ```bash
  ln -s ~/Documents/ws/animating-mascots/skills/promo-video-generator ~/.claude/skills/promo-video-generator
  ```

The code it drives lives in `media/promos/_shared/`. The finished recipes for the first ten
books are in `media/promos/{book}/`.
