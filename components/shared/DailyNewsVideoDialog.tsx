import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import ReactPlayer from "react-player";

interface DailyNewsVideoDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  videoUrl: string;
}

const DailyNewsVideoDialog: React.FC<DailyNewsVideoDialogProps> = ({
  isOpen,
  onOpenChange,
  videoUrl,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsPlaying(false); // Stop the video playback
    onOpenChange(false); // Close the modal
  };

  const handlePause = () => {
    setIsPlaying(false); // Pause the video when the user pauses it
  };

  const handleEnded = () => {
    setIsPlaying(false); // Stop the video when it ends
  };

  return (
    <Modal
      open={isOpen}
      onCancel={handleClose}
      width={720}
      style={{
        padding: 0,
        backgroundColor: "black",
        overflow: "hidden",
        borderRadius: "16px",
      }}
      footer={null}
      closable={true}
      centered
      className="custom-modal"
      destroyOnHidden // This ensures the ReactPlayer is unmounted when the modal is closed
    >
      {isOpen && ( // Only render ReactPlayer if the modal is open
        <ReactPlayer
          src={videoUrl}
          playing={isPlaying}
          controls
          width="100%"
          height="45vh"
          style={{
            objectFit: "cover",
          }}
          config={{
            file: {
              attributes: {
                controlsList: "nodownload",
              },
            },
          } as any} // Type assertion to 'any' to bypass type issues
          onPause={handlePause} // Handle pause event
          onEnded={handleEnded} // Handle end event
        />
      )}
    </Modal>
  );
};

export default DailyNewsVideoDialog;
