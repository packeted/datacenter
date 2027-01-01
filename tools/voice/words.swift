// Writes down a recording with the time of every word, on this computer alone.   swiftc -O tools/voice/words.swift -o work/words && work/words a.mp3 b.m4a
// One line for each file: path <tab> [["word", from, to], ...]
import Foundation
import Speech
import AVFoundation
@main struct Words {
  static func main() async {
    for p in CommandLine.arguments.dropFirst() {
      do {
        let t = SpeechTranscriber(locale: Locale(identifier: "en-US"), transcriptionOptions: [], reportingOptions: [], attributeOptions: [.audioTimeRange]), an = SpeechAnalyzer(modules: [t]), f = try AVAudioFile(forReading: URL(fileURLWithPath: p))
        let got = Task { () -> [[Any]] in var o: [[Any]] = []; for try await r in t.results { for q in r.text.runs { if let k = q.audioTimeRange { o.append([String(r.text[q.range].characters), k.start.seconds, k.end.seconds]) } } }; return o }
        if let last = try await an.analyzeSequence(from: f) { try await an.finalizeAndFinish(through: last) } else { await an.cancelAndFinishNow() }
        let o = try await got.value; print(p + "\t" + String(data: try JSONSerialization.data(withJSONObject: o), encoding: .utf8)!)
      } catch { print(p + "\t!" + error.localizedDescription) }
    }
  }
}
