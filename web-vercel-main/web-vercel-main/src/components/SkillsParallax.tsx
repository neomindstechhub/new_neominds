"use client";
import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";

export const skills = [
  {
    title: "Python",
    link: "https://www.python.org",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
  },
  {
    title: "TensorFlow",
    link: "https://www.tensorflow.org",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tensorflow/tensorflow-original.svg",
  },
  {
    title: "PyTorch",
    link: "https://pytorch.org",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/pytorch/pytorch-original.svg",
  },
  {
    title: "React",
    link: "https://react.dev",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
  },
  {
    title: "TypeScript",
    link: "https://www.typescriptlang.org",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
  },
  {
    title: "Node.js",
    link: "https://nodejs.org",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
  },
  {
    title: "AWS",
    link: "https://aws.amazon.com",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original.svg",
  },
  {
    title: "Docker",
    link: "https://www.docker.com",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
  },
  {
    title: "Kubernetes",
    link: "https://kubernetes.io",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/kubernetes/kubernetes-plain.svg",
  },
  {
    title: "MongoDB",
    link: "https://www.mongodb.com",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
  },
  {
    title: "PostgreSQL",
    link: "https://www.postgresql.org",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
  },
  {
    title: "Git",
    link: "https://git-scm.com",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
  },
  {
    title: "Scikit-learn",
    link: "https://scikit-learn.org",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/scikitlearn/scikitlearn-original.svg",
  },
  {
    title: "Pandas",
    link: "https://pandas.pydata.org",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/pandas/pandas-original.svg",
  },
  {
    title: "NumPy",
    link: "https://numpy.org",
    thumbnail: "https://raw.githubusercontent.com/devicons/devicon/master/icons/numpy/numpy-original.svg",
  },
];

export default function SkillsParallax() {
  return <HeroParallax products={skills} />;
}

