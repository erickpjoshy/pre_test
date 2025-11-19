"use client";
import { useState } from "react";
import BreadCrumb from "@/components/shared/BreadCrumb";
import ExamDetailsBanner from "./ExamDetailsBanner";
import ExamEligibilityFilter from "./ExamEligibilityFilter";
import ExamDetailsLayout from "./ExamDetailsLayout";
import {
  useCheckEligibility,
  useGetBackgroundCategoryList,
  useGetCms,
  useGetQualificationList,
} from "@/services/api";
import { useParams } from "next/navigation"; // Changed from react-router-dom

export default function ExamDetails() {
  const { data: qualificationList, isLoading: isQualificationLoading } =
    useGetQualificationList();
  const { data: backgroundCategoryList, isLoading: isBackgroundLoading } =
    useGetBackgroundCategoryList();
  const { mutate: checkEligibility } = useCheckEligibility();
  const params = useParams(); // Changed from useParams()
  const examSubCategorySlug = params.examSubCategorySlug as string;

  const { data: cmsDetails, isLoading: isCmsLoading } =
    useGetCms(examSubCategorySlug);

  const [modalState, setModalState] = useState({
    isOpen: false,
    isEligible: false,
  });

  const [formState, setFormState] = useState({
    education: {
      id: "",
      title: "Select Your Education Qualification",
    },
    dob: "DD-MM-YYYY",
    category: {
      id: "",
      title: "Select Your Background Category",
    },
  });

  const handleCheckEligibility = () => {
    // Ensure all fields are selected
    if (
      !formState.education.id ||
      formState.dob === "DD-MM-YYYY" ||
      !formState.category.id
    ) {
      alert("Please fill in all the fields");
      return;
    }

    // Format the date of birth to YYYY-MM-DD
    const [day, month, year] = formState.dob.split("-");
    const formattedDOB = `${year}-${month}-${day}`;

    // Prepare the payload
    const payload = {
      education_qualification_id: parseInt(formState.education.id, 10),
      background_category_id: parseInt(formState.category.id, 10),
      date_of_birth: formattedDOB,
      subcategory_slug: examSubCategorySlug,
    };

    // Call the mutation
    checkEligibility(payload, {
      onSuccess: (data) => {
        console.log("Eligibility Check Successful:", data);
        if (data.message === "You do not meet the requirements.") {
          setModalState({
            isOpen: true,
            isEligible: false,
          });
        } else {
          setModalState({
            isOpen: true,
            isEligible: true,
          });
        }
      },
      onError: (error) => {
        console.error("Eligibility Check Failed:", error);
      },
    });
  };

  return (
    <div>
      <div className="relative">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/exams/details/details-bg.webp"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className={`container mx-auto relative z-10 py-4  ${
            isCmsLoading || cmsDetails?.qualification_checker === true
              ? "mb-40"
              : "mb-0"
          }`}
        >
          <div className="w-full">
            <BreadCrumb
              path={[
                { name: "Home", path: "/" },
                { name: "Exams", path: "/exams" },
              ]}
            />
          </div>
          <ExamDetailsBanner cmsDetails={cmsDetails} isLoading={isCmsLoading} />
          {(isCmsLoading || cmsDetails?.qualification_checker === true) && (
            <ExamEligibilityFilter
              qualificationList={qualificationList || []}
              backgroundCategoryList={backgroundCategoryList || []}
              formState={formState}
              setFormState={setFormState}
              onCheckEligibility={handleCheckEligibility}
              modalState={modalState}
              setModalState={setModalState}
              isLoading={isQualificationLoading || isBackgroundLoading}
            />
          )}
        </div>
      </div>
      <div
        className={`container mx-auto   ${
          isCmsLoading || cmsDetails?.qualification_checker === true
            ? "!pt-52"
            : "!pt-10"
        }`}
      >
        <ExamDetailsLayout cmsDetails={cmsDetails} isLoading={isCmsLoading} />
      </div>
    </div>
  );
}
