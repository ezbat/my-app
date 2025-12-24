"use client"

import { loadMediapipe } from "./loadMediapipe"

export async function removeBackground(
  image: HTMLImageElement
): Promise<string> {
  await loadMediapipe()

  // @ts-ignore
  const SelfieSegmentation = (window as any).SelfieSegmentation

  if (!SelfieSegmentation) {
    throw new Error("SelfieSegmentation yüklenmedi")
  }

  return new Promise((resolve) => {
    const canvas = document.createElement("canvas")
    canvas.width = image.width
    canvas.height = image.height

    const ctx = canvas.getContext("2d")!

    const segmentation = new SelfieSegmentation({
      locateFile: (file: string) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${file}`,
    })

    segmentation.setOptions({ modelSelection: 1 })

    segmentation.onResults((results: any) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(results.segmentationMask, 0, 0)
      ctx.globalCompositeOperation = "source-in"
      ctx.drawImage(image, 0, 0)
      resolve(canvas.toDataURL("image/png"))
    })

    segmentation.send({ image })
  })
}
