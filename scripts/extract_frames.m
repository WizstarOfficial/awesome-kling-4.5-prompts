#import <AVFoundation/AVFoundation.h>
#import <CoreGraphics/CoreGraphics.h>
#import <CoreMedia/CoreMedia.h>
#import <Foundation/Foundation.h>
#import <ImageIO/ImageIO.h>
#import <UniformTypeIdentifiers/UniformTypeIdentifiers.h>

// Usage: extract_frames <input.mp4> <outputDir> <maxWidth> <fps>
int main(int argc, const char *argv[]) {
  @autoreleasepool {
    if (argc < 5) {
      fprintf(stderr, "Usage: extract_frames <input.mp4> <outputDir> <maxWidth> <fps>\n");
      return 1;
    }

    NSString *inputPath = [NSString stringWithUTF8String:argv[1]];
    NSString *outputDir = [NSString stringWithUTF8String:argv[2]];
    CGFloat maxWidth = atof(argv[3]);
    double fps = atof(argv[4]);
    if (maxWidth <= 0) maxWidth = 560.0;
    if (fps <= 0) fps = 8.0;

    NSError *dirErr = nil;
    [[NSFileManager defaultManager] createDirectoryAtPath:outputDir
                              withIntermediateDirectories:YES
                                               attributes:nil
                                                    error:&dirErr];

    NSURL *inputUrl = [NSURL fileURLWithPath:inputPath];
    AVURLAsset *asset = [AVURLAsset URLAssetWithURL:inputUrl options:nil];
    double duration = CMTimeGetSeconds(asset.duration);
    if (!isfinite(duration) || duration <= 0.5) {
      fprintf(stderr, "Invalid video duration: %f\n", duration);
      return 1;
    }

    // 3-beat highlight montage across early / mid / climax (skips frame-0 reference sheets)
    double segmentLen = fmin(1.5, duration / 3.5);
    NSMutableArray<NSNumber *> *anchors = [NSMutableArray array];
    if (duration >= 12.0) {
      [anchors addObject:@(duration * 0.10)];
      [anchors addObject:@(duration * 0.42)];
      [anchors addObject:@(duration * 0.74)];
    } else {
      [anchors addObject:@(0.2)];
    }

    NSMutableArray<NSNumber *> *timestamps = [NSMutableArray array];
    double step = 1.0 / fps;
    for (NSNumber *anchorNum in anchors) {
      double start = anchorNum.doubleValue;
      double clampedStart = fmax(0.0, fmin(start, duration - segmentLen - 0.1));
      double end = fmin(clampedStart + segmentLen, duration - 0.05);
      for (double t = clampedStart; t < end - 0.001; t += step) {
        [timestamps addObject:@(t)];
      }
    }

    AVAssetImageGenerator *generator = [[AVAssetImageGenerator alloc] initWithAsset:asset];
    generator.appliesPreferredTrackTransform = YES;
    generator.requestedTimeToleranceBefore = CMTimeMakeWithSeconds(0.04, 600);
    generator.requestedTimeToleranceAfter = CMTimeMakeWithSeconds(0.04, 600);
    generator.maximumSize = CGSizeMake(maxWidth, maxWidth);

    int saved = 0;
    for (NSUInteger i = 0; i < timestamps.count; i++) {
      CMTime cmTime = CMTimeMakeWithSeconds(timestamps[i].doubleValue, 600);
      NSError *err = nil;
      CGImageRef cgImage = [generator copyCGImageAtTime:cmTime actualTime:NULL error:&err];
      if (!cgImage) continue;

      NSString *outPath = [outputDir stringByAppendingPathComponent:
                           [NSString stringWithFormat:@"frame_%04lu.png", (unsigned long)i]];
      NSURL *outUrl = [NSURL fileURLWithPath:outPath];
      CGImageDestinationRef dest = CGImageDestinationCreateWithURL(
          (__bridge CFURLRef)outUrl,
          (__bridge CFStringRef)UTTypePNG.identifier,
          1,
          NULL);
      if (dest) {
        CGImageDestinationAddImage(dest, cgImage, NULL);
        if (CGImageDestinationFinalize(dest)) {
          saved++;
        }
        CFRelease(dest);
      }
      CGImageRelease(cgImage);
    }

    printf("{\"duration\":%.2f,\"frames\":%d}\n", duration, saved);
    return 0;
  }
}
