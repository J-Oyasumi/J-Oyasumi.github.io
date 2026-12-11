---
# 按研究经历排序：title 是核心研究问题，motivation 写动机，description 一句概括工作。
type: research
title: Research
roadmap_title: My Research Journey
# 领域图：标签、论文位置与当前研究说明均可在这里修改，坐标基于 1000 × 440。
landscape:
  title: Research Areas
  description: Overlapping research interests. C2Dex connects human video and dexterity; Heave-Ho connects humanoid loco-manipulation and multi-robot collaboration. Solid points link to publications. The open point marks current research at Sharpa Robotics.
  regions:
    - id: foundation
      label: Robot Foundation Models
      x: 90
      y: 70
    - id: human-video
      label: Learning from Human Video
      x: 185
      y: 434
    - id: humanoid
      label: Humanoid Loco-Manipulation
      x: 553
      y: 56
    - id: dexterity
      label: Dexterous Manipulation
      x: 621
      y: 416
    - id: collaboration
      label: Multi-Robot Collaboration
      x: 748
      y: 110
  papers:
    - id: chen2025acditadaptivecoordinationdiffusion
      x: 170
      y: 200
    - id: tong2026pointaction
      x: 355
      y: 150
    - id: ren2026c2dex
      x: 485
      y: 300
    - id: jiang2026colm
      x: 645
      y: 165
    - id: chen2026heaveho
      x: 840
      y: 188
  current:
    label: Sharpa Robotics
    note: Current research
    x: 742
    y: 302
game:
  map_label: Research journey toward Physical AGI
  hint: Select a project to explore
  mobile_hint: Swipe to follow the journey
  paper_label: Read the work
  goal_label: Long-term vision
  direction_label: Research motivation
  next_question_label: Next
threads:
  - id: coordinate
    title: How can VLA models support mobile manipulation?
    obstacle: VLA policies
    motivation: The manipulation capabilities of vision-language-action (VLA) models motivated me to extend them to mobile robots.
    description: In AC-DiT, we built an adaptive Diffusion Transformer policy with 2D and 3D visual fusion to coordinate the mobile base and arms.
    next_question: Transfer policies across robot embodiments.
    papers:
      - chen2025acditadaptivecoordinationdiffusion
  - id: represent
    title: How can action representations help policies transfer across robots?
    obstacle: Action representations
    motivation: Embodiment-specific action spaces limit transfer to new hardware, motivating me to study unified representations that scale with diverse datasets.
    description: PointAction predicts future RGB frames and dynamic 3D pointmaps. A lightweight diffusion decoder maps the predicted point trajectories to robot actions.
    next_question: Scale dexterous demonstrations using human video.
    papers:
      - tong2026pointaction
  - id: observe
    title: How can human video provide demonstrations for dexterous manipulation?
    obstacle: Human video for dexterity
    motivation: Collecting demonstrations for dexterous hands is costly, so I explored how to learn directly from human video.
    description: C2Dex reconstructs and retargets hand-object interactions from monocular video using stable contacts, then refines the trajectories with residual RL.
    next_question: Extend manipulation beyond tabletop workspaces.
    papers:
      - ren2026c2dex
  - id: control
    title: How can humanoids follow language instructions and spatial goals?
    obstacle: Humanoid loco-manipulation
    motivation: Since everyday spaces and tools are built for humans, I began studying how humanoids could manipulate beyond tabletop workspaces.
    description: CoLM jointly generates humanoid and object motions from text and spatial constraints, with contact-aware retargeting and whole-body tracking for real-robot execution.
    next_question: Coordinate multiple humanoids through a shared object.
    papers:
      - jiang2026colm
  - id: collaborate
    title: How can humanoids coordinate to manipulate a shared object?
    obstacle: Multi-humanoid coordination
    motivation: Tasks beyond one robot's capability led me to study how multiple humanoids could coordinate through a shared object.
    description: Heave-Ho pairs a decentralized RL controller with a VLM planner. I trained, evaluated and deployed the low-level control policies.
    next_question: Combine humanoid whole-body control with dexterous hands.
    papers:
      - chen2026heaveho
current:
  label: Now at Sharpa
  node_title: Sharpa Robotics
  node_note: Humanoid dexterous manipulation
  logo: /logos/sharpa.png
  description: At Sharpa Robotics, I am now combining humanoid whole-body control with dexterous hands for long-horizon manipulation.
vision:
  title: Physical AGI
  description: Robots with generalizable policies and reliable hardware that can adapt to everyday human environments and help people in daily life.
---

My research focuses on robot policies that generalize across tasks and embodiments, learning from human video and humanoid whole-body control. My long-term goal is **Physical AGI**: robots that can adapt to everyday human environments and help people in daily life.
