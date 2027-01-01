// swift tools/pdfpage.swift in.pdf page out.png width
import PDFKit
import AppKit
let a = CommandLine.arguments; let d = PDFDocument(url: URL(fileURLWithPath: a[1]))!; let p = d.page(at: Int(a[2])! - 1)!; let b = p.bounds(for: .mediaBox); let w = Double(a[4])!
let r = p.rotation % 180 == 0 ? b.size : NSSize(width: b.height, height: b.width)
let im = p.thumbnail(of: NSSize(width: w, height: w * r.height / r.width), for: .mediaBox)
let rep = NSBitmapImageRep(data: im.tiffRepresentation!)!
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[3])); print(d.pageCount, rep.pixelsWide, rep.pixelsHigh)
