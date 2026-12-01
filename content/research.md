---
# 按研究经历排序：title 是核心研究问题，motivation 写动机，description 一句概括工作。
type: research
title: Research
headline: Toward Physical AGI.
roadmap_title: My Research Journey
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
    title: Can robots inherit the generality of multimodal models?
    obstacle: VLA
    motivation: I wanted to turn the broad capabilities of pretrained multimodal models into diverse robot behaviors.
    description: AC-DiT explores adaptive base–arm coordination for VLA-based mobile manipulation.
    next_question: How can robot foundation models scale?
    papers:
      - chen2025acditadaptivecoordinationdiffusion
  - id: represent
    title: What action representation lets robot foundation models scale?
    obstacle: Scalable representations
    motivation: I wanted a representation that helps robot foundation models make better use of existing data.
    description: PointAction connects video prediction and robot control through transferable 3D point actions.
    next_question: Move beyond tabletop arms.
    papers:
      - tong2026pointaction
  - id: control
    title: How can humanoids manipulate beyond the tabletop?
    obstacle: Whole-body humanoids
    motivation: I began exploring whole-body humanoids to reach beyond the scale and workspace of tabletop arms.
    description: CoLM generates humanoid–object motion from text with explicit object-pose and trajectory control.
    next_question: Take on larger tasks together.
    papers:
      - jiang2026colm
  - id: collaborate
    title: How can humanoids tackle tasks too large for one robot?
    obstacle: Larger tasks & teams
    motivation: Larger, longer tasks led me to explore what teams of humanoids could accomplish together.
    description: Heave-Ho combines decentralized control and vision-language planning for long-horizon collaboration.
    next_question: Explore human data and finer manipulation.
    papers:
      - chen2026heaveho
  - id: observe
    title: Can human video provide scalable data for robot dexterity?
    obstacle: Human data & dexterity
    motivation: I wanted to explore human demonstrations as a source of experience for dexterous robot manipulation.
    description: C2Dex reconstructs and retargets hand–object interactions from monocular human video while preserving contacts.
    next_question: Bring humanoids and dexterity together.
    papers:
      - ren2026c2dex
current:
  label: Now at Sharpa
  node_title: Sharpa Robotics
  node_note: Humanoid + Dexterity
  logo: /logos/sharpa.png
  description: I am currently exploring the combination of whole-body humanoid capability and dexterous manipulation at Sharpa Robotics.
vision:
  title: Physical AGI
  description: Robots that learn, adapt, and assist across diverse real-world tasks.
---

My research has grown from using multimodal models for robot tasks to exploring scalable action representations, whole-body humanoid interaction, and learning dexterity from human data. At Sharpa Robotics, I now explore **humanoids and dexterous manipulation**. My long-term vision is **Physical AGI**: robots that learn from experience and adapt to diverse tasks in everyday life.
