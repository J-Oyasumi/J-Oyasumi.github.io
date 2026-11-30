# Publication preview clips

These silent H.264 MP4 clips are compressed excerpts of the authors' research
demonstrations. They are served locally rather than hotlinked. Each clip has a
matching first-frame WebP poster with the same aspect ratio. Original teaser
images remain the error fallback.

| Preview | Source | Edit |
| --- | --- | --- |
| `CoLM-preview.mp4` | https://sihengz02.github.io/files/colm.mp4 | Full spatial-control demonstration |
| `Heave-Ho-preview.mp4` | https://sihengz02.github.io/files/heaveho.mp4 | Full narrow-door demonstration |
| `C2Dex-preview.mp4` | https://k-jie.github.io/C2Dex/assets/videos/real/pour_robot.mp4 | Full real-robot pouring demonstration |
| `PointAction-preview.mp4` | https://oriontmt.github.io/pointaction/videos/xarm/pick_pineapple/v1.mp4 | Full real-robot demonstration |
| `AC-DiT-preview.mp4` | https://ac-dit.github.io/static/videos/Cucumber_1/cucumber_1-1.mp4 | 12-second excerpt starting at 2 seconds |

Encoding: 560 pixels wide, 20 fps, no audio, YUV 4:2:0, H.264 with CRF 28,
and `faststart` for progressive playback.

To configure a clip, keep `preview={teaser-file}`, add
`preview_video={clip-file.mp4}` and `preview_ratio={width / height}` to the paper
in the corresponding `content/publications/*.md` file, and export `clip-file.webp` as the video poster.
Previews loop automatically without playback controls or click interaction.
Playback is limited to visible previews in the active tab. Reduced-motion visits
show the static poster.
