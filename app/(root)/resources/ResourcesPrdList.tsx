'use client';
import { useState, useRef, useEffect } from 'react';
import { Modal } from 'antd';
import { IoCloseOutline } from 'react-icons/io5';

interface InfographicsListProps {
  Data: any;
}

export default function InfographicsList({ Data }: InfographicsListProps) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [expandedDescriptions, setExpandedDescriptions] = useState<{
    [key: string]: boolean;
  }>({});
  const [truncatedDescriptions, setTruncatedDescriptions] = useState<{
    [key: string]: boolean;
  }>({});
  const descriptionRefs = useRef<{
    [key: string]: HTMLParagraphElement | null;
  }>({});

  const handleImageClick = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedImage(null);
  };

  const toggleDescription = (id: string) => {
    setExpandedDescriptions(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    const checkTruncation = () => {
      const newTruncatedDescriptions: { [key: string]: boolean } = {};

      Object.keys(descriptionRefs.current).forEach(id => {
        const ref = descriptionRefs.current[id];
        if (ref) {
          // Check if the element is being truncated
          const isTruncated = ref.scrollHeight > ref.clientHeight;
          newTruncatedDescriptions[id] = isTruncated;
        }
      });

      setTruncatedDescriptions(newTruncatedDescriptions);
    };

    // Check truncation initially and on window resize
    checkTruncation();
    window.addEventListener('resize', checkTruncation);

    // Cleanup event listener
    return () => window.removeEventListener('resize', checkTruncation);
  }, [Data]);

  return (
    <>
      {Data?.length === 0 ? (
        <div className="my-40 text-center">No Data</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-2 mb-20">
          {Data?.map((infograph: any) => (
            <div className="flex flex-col gap-2" key={infograph.id}>
              <div
                className="rounded-xl overflow-hidden h-72"
                style={{ border: '1px solid rgba(0, 0, 0, 0.10)' }}
              >
                <img
                  src={infograph?.file}
                  alt=""
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => handleImageClick(infograph?.file)}
                />
              </div>
              <div>
                <p
                  ref={el => {
                    if (el) descriptionRefs.current[infograph.id] = el;
                  }}
                  className={`text-ellipsis ${
                    expandedDescriptions[infograph.id]
                      ? 'line-clamp-none'
                      : 'line-clamp-2'
                  }`}
                >
                  {infograph?.description}
                </p>
                {/* Show More button logic */}
                {truncatedDescriptions[infograph.id] && (
                  <div
                    className="text-blue-600 cursor-pointer hover:text-blue-800 mt-1 text-sm"
                    onClick={() => toggleDescription(infograph.id)}
                  >
                    {expandedDescriptions[infograph.id]
                      ? 'Show Less'
                      : 'Show More'}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={isModalVisible}
        onCancel={handleCloseModal}
        footer={null}
        closable={false}
        centered={true}
        width="80%"
        style={{ top: 20 }}
        bodyStyle={{
          padding: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: '80vh' }}>
          <img
            src={selectedImage || ''}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
          <button
            onClick={handleCloseModal}
            className="absolute border-[1px]  p-1"
            style={{
              top: 10,
              right: 10,
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <IoCloseOutline size={24} className="text-gray-500" />
          </button>
        </div>
      </Modal>
    </>
  );
}
