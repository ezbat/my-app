"use client"

let loaded = false

export function loadMediapipe(): Promise<void> {
  if (loaded) return Promise.resolve()

  return new Promise((resolve) => {
    const script = document.createElement("script")
    script.src =
      "https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/selfie_segmentation.js"
    script.async = true
    script.onload = () => {
      loaded = true
      resolve()
    }
    document.body.appendChild(script)
  })
}
