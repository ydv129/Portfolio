"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

export const MotionRoot = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
