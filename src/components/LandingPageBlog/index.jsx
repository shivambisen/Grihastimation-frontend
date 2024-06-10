import { Img, Heading } from "./..";
import React from "react";

export default function LandingPageBlog({
  image = "images/img_image_350x384.png",
  title = "9 Easy-to-Ambitious DIY Projects to Improve Your Home",
  description = "Read the Article",
  ...props
}) {
  return (
    <div {...props} className={`${props.className} flex flex-col w-full gap-6`}>
      <Img src={image} alt="article image" className="h-[350px] w-full rounded-[10px] object-cover md:h-auto" />
      <div className="flex flex-col gap-[23px] self-stretch">
        <Heading size="3xl" as="h4" className="leading-[135%] tracking-[-0.48px] !text-white-A700">
          {title}
        </Heading>
        <div className="flex items-center gap-2 self-start">
          <Heading size="md" as="h6" className="!text-deep_orange-400">
            {description}
          </Heading>
          <Img
            src="images/img_arrow_left_deep_orange_400.svg"
            alt="arrow image"
            className="h-[24px] w-[24px] self-start"
          />
        </div>
      </div>
    </div>
  );
}
