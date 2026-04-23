import { SectionTitle } from "@/components/SectionTitle";
import StarRating from "@/components/StarRating";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import React from "react";

const Testimonials = ({ testimonials }) => {
  return (
    <section className="pb-8 md:pb-12 lg:pb-24">
      <div className="px-4 md:px-10 lg:px-20 xl:px-52">
        <SectionTitle className="mb-6">Testimonials</SectionTitle>
        <Carousel
          opts={{
            align: "start",
          }}
          className="max-2xl:w-[90%] w-full mx-auto"
        >
          <CarouselPrevious />
          <CarouselNext />
          <CarouselContent className="py-4">
            {testimonials.map((course) => (
              <CarouselItem
                key={course.id}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="sm:break-inside-avoid">
                  <blockquote className="rounded-lg bg-gray-50 p-6  sm:p-8 shadow-sm">
                    <div className="flex items-center gap-4">
                      <Image
                        alt=""
                        src={"/categories/photography.jpg"}
                        width="56"
                        height="56"
                        className="size-14 rounded-full object-cover"
                      />
                      <div>
                        <p className="mt-0.5 text-lg font-medium text-gray-900">
                          {course?.userId?.first_name}{" "}
                          {course?.userId?.last_name}
                        </p>
                        <div className="flex justify-center gap-0.5 text-yellow-600">
                          <StarRating rating={3.5} />
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-gray-700">
                      <span className="text-success">{course?.content}</span>
                      <br />
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Reprehenderit optio asperiores eos ullam, magni error eius
                      doloremque quasi voluptatum temporibus nesciunt corrupti
                      voluptas praesentium veniam aperiam, repudiandae debitis
                      laboriosam architecto.
                    </p>
                  </blockquote>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
