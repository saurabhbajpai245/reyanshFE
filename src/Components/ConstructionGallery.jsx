
import { useEffect, useRef, useState } from 'react';

const beforeMedia = [
  {
    type: 'image',
    src: '/before/image-1.jpeg',
    title: 'Initial Site Condition',
  },
  {
    type: 'image',
    src: '/before/image-2.jpeg',
    title: 'Construction Site Preparation',
  },
  {
    type: 'image',
    src: '/before/image-3.jpeg',
    title: 'In-Progress Construction Image',
  },
  {
    type: 'image',
    src: '/before/image-4.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/before/image-5.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/before/image-6.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/before/image-7.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/before/image-8.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/before/image-9.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/before/image-10.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/before/image-11.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/before/image-12.jpeg',
    title: '',
  }
]

const afterMedia = [
  {
    type: 'image',
    src: '/after/image-7.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-11.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-12.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-13.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-1.jpeg',
    title: 'Completed Interior',
  },
  {
    type: 'image',
    src: '/after/image-2.jpeg',
    title: 'Finished Construction',
  },
  {
    type: 'image',
    src: '/after/image-3.jpeg',
    title: 'Completed Interior',
  },
  {
    type: 'image',
    src: '/after/image-8.jpeg',
    title: '',
  },
  {
    type: 'video',
    src: '/after/video-2.mp4',
    title: 'Completed Project Video',
  },
  {
    type: 'image',
    src: '/after/image-4.jpeg',
    title: '',
  },
  {
    type: 'video',
    src: '/after/video-1.mp4',
    title: 'Completed Project Video',
  },
  {
    type: 'image',
    src: '/after/image-5.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-6.jpeg',
    title: '',
  },
  {
    type: 'video',
    src: '/after/video-3.mp4',
    title: 'Completed Project Video',
  },
  {
    type: 'image',
    src: '/after/image-9.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-10.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-14.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-15.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-16.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-17.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-18.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-19.jpeg',
    title: '',
  },
  {
    type: 'image',
    src: '/after/image-20.jpeg',
    title: '',
  }
] 

// Reusable slider
function GallerySlider({ title, subtitle, items, onMediaClick }) {
  const sliderRef = useRef(null)

  const scroll = (direction) => {
    if (!sliderRef.current) return

    sliderRef.current.scrollBy({
      left: direction * sliderRef.current.clientWidth * 0.8,
      behavior: 'smooth',
    })
  }

  return (
    <div className="mt-12">

      {/* Slider heading */}
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {subtitle}
          </p>

          <h3 className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">
            {title}
          </h3>
        </div>

        {/* Navigation buttons */}
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={`Previous ${title} media`}
            className="flex h-10 w-10 items-center justify-center border border-navy/20 transition hover:bg-navy hover:text-white"
          >
            ←
          </button>

          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={`Next ${title} media`}
            className="flex h-10 w-10 items-center justify-center border border-navy/20 transition hover:bg-navy hover:text-white"
          >
            →
          </button>
        </div>
      </div>

      {/* Media slider */}
      <div
        ref={sliderRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => onMediaClick(item)}
            className="group relative w-[85%] shrink-0 snap-start overflow-hidden bg-navy text-left sm:w-[48%] lg:w-[32%]"
            aria-label={`View ${item.title}`}
          >
            {item.type === 'image' ? (
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-[260px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[320px]"
              />
            ) : (
              <div className="relative">
                <video
                  src={item.src}
                  preload="metadata"
                  muted
                  playsInline
                  className="h-[260px] w-full object-cover sm:h-[320px]"
                />

                <div className="absolute inset-0 bg-navy/25" />

                <span className="absolute left-4 top-4 bg-gold px-3 py-1 text-xs font-semibold text-navy">
                  VIDEO
                </span>
              </div>
            )}

            {/* Hover overlay */}
            {
                item.type === 'video' && 
                <div className="absolute inset-0 flex items-center justify-center bg-navy/0 transition group-hover:bg-navy/35">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-xl text-navy shadow-lg transition group-hover:scale-110">
                  {item.type === 'video' ? '▶' : '⛶'}
                </span>
              </div>
            }
            

            {/* Image information */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent px-5 pb-5 pt-12 text-white">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-1 text-xs text-white/75">
                {item.type === 'video' ? 'Watch video' : 'View full image'} →
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default function ConstructionGallery() {
  const [selectedMedia, setSelectedMedia] = useState(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const viewerRef = useRef(null)

  // Close viewer using Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedMedia(null)
        setIsFullscreen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Prevent background scrolling while viewer is open
  useEffect(() => {
    document.body.style.overflow = selectedMedia ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedMedia])

  const openFullscreen = async () => {
    if (!viewerRef.current) return

    try {
      if (viewerRef.current.requestFullscreen) {
        await viewerRef.current.requestFullscreen()
        setIsFullscreen(true)
      }
    } catch (error) {
      console.error('Fullscreen unavailable:', error)
    }
  }

  const closeViewer = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    }

    setSelectedMedia(null)
    setIsFullscreen(false)
  }

  return (
    <section id="gallery" className="bg-white px-5 py-20 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Project Transformation
          </p>

          <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            From Ground to Greatness.
          </h2>

          <p className="mt-5 leading-8 text-navy-light">
            Explore construction transformations through photographs and
            videos, capturing the journey from the initial site condition
            to the finished space.
          </p>

          <div className="mx-auto mt-7 h-px w-16 bg-gold" />
        </div>

        {/* Before slider */}
        <GallerySlider
          title="In-Progress Projects"
          subtitle="The Beginning"
          items={beforeMedia}
          onMediaClick={setSelectedMedia}
        />

        {/* After slider */}
        <GallerySlider
          title="Completed Projects"
          subtitle="The Transformation"
          items={afterMedia}
          onMediaClick={setSelectedMedia}
        />

      </div>

      {/* Full-screen media viewer */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-8"
          onClick={closeViewer}
        >
          <div
            ref={viewerRef}
            className="relative flex h-full w-full items-center justify-center bg-black"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close button */}
            <button
              type="button"
              onClick={closeViewer}
              aria-label="Close media viewer"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl text-white transition hover:bg-white/30 sm:right-5 sm:top-5"
            >
              ×
            </button>

            {/* Fullscreen button */}
            <button
              type="button"
              onClick={openFullscreen}
              disabled={isFullscreen}
              aria-label="Enter browser fullscreen"
              className="absolute right-16 top-3 z-20 rounded-full bg-white/15 px-4 py-3 text-sm text-white transition hover:bg-white/30 disabled:opacity-50 sm:right-20 sm:top-5"
            >
              ⛶
            </button>

            {/* Selected image */}
            {selectedMedia.type === 'image' ? (
              <img
                src={selectedMedia.src}
                alt={selectedMedia.title}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <video
                key={selectedMedia.src}
                src={selectedMedia.src}
                controls
                autoPlay
                playsInline
                className="max-h-full max-w-full object-contain"
              />
            )}

            {/* Media title */}
            <div className="absolute bottom-4 left-4 right-4 text-center text-sm text-white/80 sm:bottom-6">
              {selectedMedia.title}
            </div>

          </div>
        </div>
      )}
    </section>
  )
}
