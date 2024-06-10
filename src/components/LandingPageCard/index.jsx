import { Heading, Button, Img } from "./..";
import React from "react";

export default function LandingPageCard({
  imageone = "images/img_image_260x384.png",
  locationtext = "2861 62nd Ave, Oakland, CA 94605",
  bedroomtext = "3 Bed Room",
  bathroomtext = "1 Bath",
  sqfttext = "1,032 sqft",
  familytext = "Family",
  viewdetailsbutton = "View Details",
  pricetext = "$649,900",
  ...props
}) {
  return (
    <div {...props} className={`${props.className} flex flex-col`}>
      <Img
        src={imageone}
        alt="mainimage"
        className="h-[260px] w-full rounded-tl-[10px] rounded-tr-[10px] object-cover md:h-auto"
      />
      <div className="flex flex-col items-center gap-[25px] self-stretch rounded-bl-[10px] rounded-br-[10px] border border-solid border-red-100_01 bg-gray-50_01 px-5 py-[30px] sm:py-5">
        <div className="flex items-center gap-3 self-start">
          <Img src="images/img_linkedin_gray_900.svg" alt="linkedinicon" className="h-[24px] w-[24px]" />
          <Heading as="h6" className="self-end">
            {locationtext}
          </Heading>
        </div>
        <div className="flex flex-col gap-[19px] self-stretch">
          <div className="flex justify-between gap-5">
            <div className="flex items-center gap-3">
              <Img src="images/img_bookmark.svg" alt="bedroomicon" className="h-[20px] w-[20px] self-start" />
              <Heading as="h6" className="!text-gray-700">
                {bedroomtext}
              </Heading>
            </div>
            <div className="flex items-center gap-3">
              <Img src="images/img_user.svg" alt="bathroomicon" className="h-[20px] w-[20px] self-start" />
              <Heading as="h6" className="!text-gray-700">
                {bathroomtext}
              </Heading>
            </div>
          </div>
          <div className="flex justify-between gap-5">
            <div className="flex items-center gap-3">
              <Img src="images/img_microphone.svg" alt="sizeicon" className="h-[20px] w-[20px] self-start" />
              <Heading as="h6" className="!text-gray-700">
                {sqfttext}
              </Heading>
            </div>
            <div className="flex items-center gap-3">
              <Img src="images/img_user_20x20.svg" alt="familyicon" className="h-[20px] w-[20px] self-start" />
              <Heading as="h6" className="!text-gray-700">
                {familytext}
              </Heading>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-5 self-stretch pr-[47px] md:pr-5">
          <Button shape="round" className="min-w-[156px] font-semibold sm:px-5">
            {viewdetailsbutton}
          </Button>
          <Heading size="3xl" as="h4" className="tracking-[-0.48px]">
            {pricetext}
          </Heading>
        </div>
      </div>
    </div>
  );
}
