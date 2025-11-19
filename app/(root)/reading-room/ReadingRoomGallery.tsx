import { Modal } from 'antd';
import { Swiper as SwiperType } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Virtual } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Masonry from 'react-responsive-masonry';
import Measure, { ContentRect } from 'react-measure';
import { GoChevronLeft } from 'react-icons/go';
import { FiChevronRight } from 'react-icons/fi';
import { useEffect, useRef, useState } from 'react';
import '@/styles/cms-texteditor.css';

interface GalleryImage {
  id: string | number;
  image: string;
  alt?: string;
}

interface ReadingRoomGalleryProps {
  images?: GalleryImage[];
  roomDesc?: string;
}

const useColumnsCount = () => {
  const [columnsCount, setColumnsCount] = useState<number>(4);

  const handleResize = (contentRect: ContentRect) => {
    const width = contentRect.bounds?.width || 0;
    if (width >= 1200) {
      setColumnsCount(3);
    } else if (width >= 992) {
      setColumnsCount(3);
    } else if (width >= 768) {
      setColumnsCount(2);
    } else {
      setColumnsCount(2);
    }
  };

  return { columnsCount, handleResize };
};

const ReadingRoomGallery: React.FC<ReadingRoomGalleryProps> = ({
  images = [],
  roomDesc = '',
}) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const swiperRef = useRef<{ swiper: SwiperType } | null>(null);
  const { columnsCount, handleResize } = useColumnsCount();

  const openModal = (index: number) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (isModalOpen && swiperRef.current?.swiper) {
      swiperRef.current.swiper.slideTo(currentImageIndex, 0);
    }
  }, [isModalOpen, currentImageIndex]);

  const handleSlideChange = (swiper: SwiperType) => {
    setCurrentImageIndex(swiper.activeIndex);
  };

  const handlePrev = () => {
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.slideNext();
    }
  };

  // if (!images.length) {
  //   return null;
  // }

  return (
    <div className="mt-10 mb-20">
      <div>
        <p className="text-xl md:text-3xl font-bold mb-4">Gallery</p>
        {roomDesc && (
          <div
            className="cms-texteditor mb-4"
            dangerouslySetInnerHTML={{ __html: roomDesc }}
          />
        )}
      </div>
      <div>
        <Measure bounds onResize={handleResize}>
          {({ measureRef }) => (
            <div ref={measureRef} className="w-full mt-10">
              <Masonry columnsCount={columnsCount} gutter="16px">
                {images.map((image, index) => (
                  <div
                    key={image.id}
                    className="overflow-hidden cursor-pointer rounded-xl"
                    onClick={() => openModal(index)}
                  >
                    <img
                      src={image.image}
                      alt={image.alt || `Gallery image ${image.id}`}
                      className="w-full h-full object-cover transform transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                ))}
              </Masonry>
            </div>
          )}
        </Measure>
        <Modal
          open={isModalOpen}
          onCancel={closeModal}
          footer={null}
          centered
          className="gallery-modal md:!w-[75vw]"
          destroyOnHidden
        >
          <div className="relative flex items-center justify-center p-4">
            <Swiper
              ref={swiperRef}
              modules={[Navigation, Virtual]}
              spaceBetween={10}
              slidesPerView={1}
              virtual
              className="w-full h-[50vh] md:h-[75vh]"
              onSlideChange={handleSlideChange}
              initialSlide={currentImageIndex}
            >
              {images.map((image, index) => (
                <SwiperSlide
                  key={image.id}
                  virtualIndex={index}
                  className="flex items-center justify-center h-full"
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <img
                      src={image.image}
                      alt={image.alt || `Gallery image ${image.id}`}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              className="img-prev absolute md:left-4 left-0 top-1/2 transform -translate-y-1/2 md:bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition z-10 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous Image"
              onClick={handlePrev}
              disabled={currentImageIndex === 0}
            >
              <GoChevronLeft className="w-5 h-5 md:w-8 md:h-8" />
            </button>

            <button
              className="img-next absolute md:right-4 right-0 top-1/2 transform -translate-y-1/2 md:bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition z-10 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next Image"
              onClick={handleNext}
              disabled={currentImageIndex === images.length - 1}
            >
              <FiChevronRight className="w-5 h-5 md:w-8 md:h-8" />
            </button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default ReadingRoomGallery;
