---
title: 'Voice-Controlled Robot Arm'
date: 2026-04-25
tags:
  - Investigation
  - Use of Engineering Tools
  - Life-long Learning
authors:
  - default
draft: false
featureImage: /static/images/image-5.png
summary: 'A personal project: a 5-DOF robot arm you talk to, with a depth camera and object detection so it can find and pick up small objects. Placed second at a project showcase.'
---

**Investigation:** I tested whether my depth camera could actually see the objects I wanted the arm to pick up, and found that it couldn't.

**Use of Engineering Tools:** I built the perception pipeline with Open3D and YOLOv8, and used RANSAC plane fitting to find the table surface.

**Life-long Learning:** I taught myself forward kinematics for this project, outside of any course.

---

_Photo: Demoing the arm (on the table, right) at the engineering project showcase._

## What I built

A five-joint (5-DOF) robot arm that takes spoken commands. A Kinect depth camera gives it "eyes": YOLOv8 finds objects in the image, and Open3D processes the depth data, using RANSAC plane fitting to find the surface of the table. I demoed it at an engineering project showcase before it was finished, and it placed second.

## What I learned

The biggest lesson was to match the sensor to the task. I wanted the arm to pick and place objects 2 to 3 cm across, but the Kinect's depth data isn't detailed enough at that size for reliable plane fitting or grasping. I also learned the theory underneath: RANSAC for fitting a plane to noisy points, and how multiplying each joint's transformation matrix in sequence gives you the position of the end effector.

## How this connects to my goals

The kinematics I taught myself here is the foundation of the robotics manipulation course I'm taking now. It's the same math, and this time with the theory behind it.

## Critique: what I'd do differently

**What worked:** the perception pipeline ran end to end, and the demo was clear enough to draw a crowd and place second.

**What I'd change:** I'd start from the requirement, not the hardware I already owned. The smallest object I want to grab sets the sensor resolution I need, and I should have checked the Kinect against that number before building around it. My next step is a more detailed sensor.

**What it taught me about myself as an engineer:** I enjoyed this project, but it doesn't help anyone yet, and I found I care less about it than about work with real impact. That's part of why I've put it on pause and put my time into climate work instead.
