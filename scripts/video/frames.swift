import AVFoundation
import AppKit
let args = CommandLine.arguments
let url = URL(fileURLWithPath: args[1]); let out = args[2]
let times = args[3].split(separator: ",").compactMap { Double($0) }
let maxW = Double(args.count > 4 ? args[4] : "640")!
let asset = AVURLAsset(url: url)
let gen = AVAssetImageGenerator(asset: asset)
gen.appliesPreferredTrackTransform = true
gen.requestedTimeToleranceBefore = .zero; gen.requestedTimeToleranceAfter = .zero
gen.maximumSize = CGSize(width: maxW, height: maxW)
for t in times {
  do {
    let img = try gen.copyCGImage(at: CMTime(seconds: t, preferredTimescale: 600), actualTime: nil)
    let rep = NSBitmapImageRep(cgImage: img)
    let data = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.82])!
    try data.write(to: URL(fileURLWithPath: "\(out)_\(String(format: "%05.1f", t)).jpg"))
  } catch { print("err \(t): \(error)") }
}
