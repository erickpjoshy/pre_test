"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import { FreeMode, Mousewheel } from "swiper/modules";
import SparkleButton from "@/components/shared/SparkleButton";
import { useGetTeamMembers } from "@/services/api";

interface TeamMember {
  name: string;
  position: string;
  image: string;
}

const TeamCard: React.FC<TeamMember> = ({ name, position, image }) => {
  return (
    <div className="w-full h-[21.9rem] rounded-3xl overflow-hidden mt-10 relative">
      <img
        src={image}
        alt={`${name} profile`}
        className="w-full h-full object-cover"
      />
      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-4 left-4">
        <p className="font-semibold text-lg text-white">{name}</p>
        <p className="font-base text-sm text-white">{position}</p>
      </div>
    </div>
  );
};

export default function OurTeam() {
  const { data: teamMembers } = useGetTeamMembers() as { data: TeamMember[] };

  return (
    <section className="discover-learning bg-opal mt-16 md:mt-24 pt-12 md:pt-20 pb-14 md:pb-20">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center ">
          <div className="flex flex-col items-center text-center">
            <SparkleButton text="Our Team" border={false} />
            <p className="text-2xl md:text-4xl font-medium mt-6 md:max-w-full max-w-72">
              Meet The People Behind The Magic
            </p>
            <p className="text-sm text-[#595959] max-w-3xl font-normal mt-2">
              Meet the passionate and dedicated professionals behind our
              success. Together, we strive to create innovative solutions and
              deliver exceptional experiences to empower your learning journey.
            </p>
          </div>
          <Swiper
            freeMode={true}
            mousewheel={{
              forceToAxis: true,
              sensitivity: 1,
            }}
            slidesPerView={1}
            spaceBetween={20}
            breakpoints={{
              375: {
                slidesPerView: 1.3,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 40,
              },
            }}
            grabCursor
            className="w-full"
            modules={[FreeMode, Mousewheel]}
          >
            {teamMembers?.map((member, index) => (
              <SwiperSlide key={index}>
                <TeamCard
                  name={member.name}
                  position={member.position}
                  image={member.image}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
