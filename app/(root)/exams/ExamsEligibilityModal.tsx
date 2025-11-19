import { Modal } from "antd";

interface EligibilityModalProps {
  isOpen: boolean;
  handleClose: () => void;
  isEligible: boolean;
}

export const ExamsEligibilityModal = ({
  isOpen,
  handleClose,
  isEligible,
}: EligibilityModalProps) => {
  return (
    <Modal
      open={isOpen}
      onCancel={handleClose}
      width={400}
      footer={null}
      closable={false}
      centered
      className="flex items-center justify-center"
      destroyOnHidden
    >
      <div className="flex flex-col items-center justify-center py-6">
        <img
          src={
            isEligible
              ? "/assets/exams/details/emoji-happy.webp"
              : "/assets/exams/details/emoji-sad.webp"
          }
          alt={isEligible ? "Success" : "Failed"}
          className="w-28 h-28 mx-auto mb-4"
        />
        <p className="text-xl font-semibold mb-2">
          {isEligible ? "Congratulations" : "We are Sorry!!"}
        </p>
        <p className="text-gray-600 text-center mb-6">
          {isEligible
            ? "You meet all the eligibility criteria to attend the exam. Best of luck!"
            : "You do not meet the eligibility criteria for this exam."}
        </p>
        <button
          onClick={handleClose}
          className="w-full max-w-xs mx-auto px-4 py-2 text-primary border border-primary rounded-lg hover:bg-opal transition-colors"
        >
          Close
        </button>
      </div>
    </Modal>
  );
};
