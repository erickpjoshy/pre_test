import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import ReactPlayer from "react-player";

interface VideoDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  videoUrl: string;
}

const VideoDialog: React.FC<VideoDialogProps> = ({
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
      width={340}
      styles={{
        body: {
          padding: 0,
          height: 640,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "black",
        },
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
          height="100%"
          style={{
            objectFit: "cover",
          }}
          // config prop removed because 'file' is not a valid property in type 'Config'
          onPause={handlePause} // Handle pause event
          onEnded={handleEnded} // Handle end event
        />
      )}
    </Modal>
  );
};

export default VideoDialog;