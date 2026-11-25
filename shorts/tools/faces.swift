// Face boxes with Apple Vision (macOS, no install): swift faces.swift DIR → one line per JPEG:
//   name cx cy w h   (0–1, top-left origin; the largest face)   or   name none
import AppKit
import Foundation
import Vision

let dir = CommandLine.arguments[1]
let files = try! FileManager.default.contentsOfDirectory(atPath: dir).filter { $0.hasSuffix(".jpg") }.sorted()
for f in files {
  let url = URL(fileURLWithPath: dir).appendingPathComponent(f)
  guard let img = NSImage(contentsOf: url), let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
  let req = VNDetectFaceRectanglesRequest()
  try? VNImageRequestHandler(cgImage: cg, options: [:]).perform([req])
  if let r = (req.results ?? []).max(by: { $0.boundingBox.width < $1.boundingBox.width }) {
    let b = r.boundingBox
    print(f, String(format: "%.4f %.4f %.4f %.4f", b.midX, 1 - b.midY, b.width, b.height))
  } else { print(f, "none") }
}
