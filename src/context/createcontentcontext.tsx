"use client";

import { createContext, useContext, useState } from "react";

type ContentType = "blog" | "vlog" | "content";

type BlogPayload = {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  coverImage: string;
};

type ContextType = {
  isOpen: boolean;
  type: ContentType | null;
  openModal: (type: ContentType) => void;
  closeModal: () => void;
  submitBlog: (blog: BlogPayload) => void;
};

const CreateContentContext = createContext<ContextType | null>(null);

export function CreateContentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState<ContentType | null>(null);

  const openModal = (t: ContentType) => {
    setType(t);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setType(null);
  };

  const submitBlog = (blog: BlogPayload) => {
    console.log("BLOG SUBMITTED:", blog);
    closeModal();
  };

  return (
    <CreateContentContext.Provider
      value={{ isOpen, type, openModal, closeModal, submitBlog }}
    >
      {children}
    </CreateContentContext.Provider>
  );
}

export function useCreateContent() {
  const ctx = useContext(CreateContentContext);
  if (!ctx) {
    throw new Error(
      "useCreateContent must be used inside CreateContentProvider"
    );
  }
  return ctx;
}
