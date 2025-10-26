import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageGalleryProps {
  images: string[];
  title?: string;
}

export function ImageGallery({ images, title }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  const handlePrevious = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % images.length);
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4" data-testid="gallery-grid">
        {images.map((image, index) => (
          <div
            key={index}
            className="aspect-square overflow-hidden rounded-xl cursor-pointer hover-elevate active-elevate-2 transition-all"
            onClick={() => setSelectedIndex(index)}
            data-testid={`gallery-image-${index}`}
          >
            <img
              src={image}
              alt={`${title} - صورة ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <Dialog open={selectedIndex !== null} onOpenChange={() => setSelectedIndex(null)}>
        <DialogContent className="max-w-4xl p-0 bg-black/95 border-none" data-testid="dialog-lightbox">
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 left-4 z-10 bg-background/10 backdrop-blur-sm hover:bg-background/20 text-white"
              onClick={() => setSelectedIndex(null)}
              data-testid="button-close-lightbox"
            >
              <X className="w-6 h-6" />
            </Button>

            {selectedIndex !== null && (
              <>
                <img
                  src={images[selectedIndex]}
                  alt={`${title} - صورة ${selectedIndex + 1}`}
                  className="w-full max-h-[80vh] object-contain"
                  data-testid={`lightbox-image-${selectedIndex}`}
                />

                {images.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-1/2 right-4 -translate-y-1/2 bg-background/10 backdrop-blur-sm hover:bg-background/20 text-white"
                      onClick={handlePrevious}
                      data-testid="button-previous-image"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-1/2 left-4 -translate-y-1/2 bg-background/10 backdrop-blur-sm hover:bg-background/20 text-white"
                      onClick={handleNext}
                      data-testid="button-next-image"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </Button>
                  </>
                )}
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
