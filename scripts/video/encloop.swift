// usage: encloop <in> <out> <start> <dur> <maxW> <maxH> <bitrate>
import AVFoundation
let a = CommandLine.arguments
let asset = AVURLAsset(url: URL(fileURLWithPath: a[1]))
let out = URL(fileURLWithPath: a[2]); try? FileManager.default.removeItem(at: out)
let start = Double(a[3])!, dur = Double(a[4])!, maxW = Double(a[5])!, maxH = Double(a[6])!, br = Int(a[7])!
let track = asset.tracks(withMediaType: .video)[0]
let nat = track.naturalSize.applying(track.preferredTransform)
let sw = abs(nat.width), sh = abs(nat.height)
let k = min(maxW / sw, maxH / sh, 1)
let w = Int((sw * k / 2).rounded()) * 2, h = Int((sh * k / 2).rounded()) * 2
let reader = try! AVAssetReader(asset: asset)
reader.timeRange = CMTimeRange(start: CMTime(seconds: start, preferredTimescale: 600), duration: CMTime(seconds: dur, preferredTimescale: 600))
let ro = AVAssetReaderTrackOutput(track: track, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
reader.add(ro)
let writer = try! AVAssetWriter(outputURL: out, fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true
let vi = AVAssetWriterInput(mediaType: .video, outputSettings: [
  AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: w, AVVideoHeightKey: h,
  AVVideoScalingModeKey: AVVideoScalingModeResizeAspectFill,
  AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: br, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoMaxKeyFrameIntervalKey: 60]])
vi.transform = .identity
writer.add(vi)
reader.startReading(); writer.startWriting()
writer.startSession(atSourceTime: CMTime(seconds: start, preferredTimescale: 600))
let q = DispatchQueue(label: "enc"); let g = DispatchGroup(); g.enter()
vi.requestMediaDataWhenReady(on: q) {
  while vi.isReadyForMoreMediaData {
    if let sb = ro.copyNextSampleBuffer() { vi.append(sb) } else { vi.markAsFinished(); g.leave(); return }
  }
}
g.wait()
let s = DispatchSemaphore(value: 0); writer.finishWriting { s.signal() }; s.wait()
print("\(w)x\(h) status=\(writer.status.rawValue) \(writer.error?.localizedDescription ?? "")")
