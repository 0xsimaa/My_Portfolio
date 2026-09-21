"use client"

// Client boundary: the component map below includes an interactive component
// (PreBlock); evaluating the MDX body inside a server component would try to
// dot into that client-module proxy and crash. As a client component this
// still server-renders to HTML for SEO.
//
// We deliberately do NOT import from "next-contentlayer2/hooks" — its index
// re-exports useLiveReload, which pulls in pages-router modules that break
// app-router SSR. This is the same small implementation.
import React from "react"
import ReactDOM from "react-dom"
import * as jsxDevRuntime from "react/jsx-dev-runtime"
import * as jsxRuntime from "react/jsx-runtime"
import Image, { type ImageProps } from "next/image"
import { PreBlock } from "@/components/pre-block"

// Merged so the evaluated body works whether contentlayer compiled it with
// the production runtime (jsx/jsxs) or the dev runtime (jsxDEV).
const _jsx_runtime = { ...jsxDevRuntime, ...jsxRuntime }

function getMDXComponent(code: string) {
  const scope = { React, ReactDOM, _jsx_runtime }
  const fn = new Function(...Object.keys(scope), code)
  return fn(...Object.values(scope)).default
}

function MdxImage(props: ImageProps) {
  return (
    <Image
      {...props}
      alt={props.alt ?? ""}
      loading={props.loading ?? "lazy"}
      sizes={props.sizes ?? "(min-width: 1280px) 1280px, 92vw"}
      className={["rounded-lg", props.className].filter(Boolean).join(" ")}
    />
  )
}

const components = {
  Image: MdxImage,
  // Adds a copy-to-clipboard button to every fenced code block
  pre: PreBlock,
}

export function Mdx({ code }: { code: string }) {
  const Component = React.useMemo(() => getMDXComponent(code), [code])

  return <Component components={components} />
}
