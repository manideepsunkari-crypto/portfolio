/*
Certifications Component
- This component represents the certifications section of the application.

Add/change/delete data:
==> data/certifications.ts

Usage Example:
<Certifications />

*/
"use client";
import { CertificationsList } from "@/data";
import HoverAnimContainer from "../HoverAnimContainer";

const Certifications = () => {
  return (
    <div className="flex flex-col items-center about-main w-screen bg-black px-8 sm:px-8 lg:px-36 py-16">
      <h2 className="place-self-start text-md sm:text-md lg:text-2xl bg-clip-text text-transparent bg-gradient-to-b from-green-400 to-blue-500 pointer-events-none pb-4">
        Certifications👇
      </h2>

      {CertificationsList.map((item, index) => (
        <div className="w-full" key={`certification-${index}`}>
          <HoverAnimContainer>
            <div className="flex flex-col gap-4 py-8 sm:py-8 md:py-10 px-4 sm:px-8 md:px-16 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-2 max-w-2xl">
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                  {item?.role}
                </p>
                <p className="text-md sm:text-lg lg:text-xl bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500 pointer-events-none">
                  {item?.company}
                  <span className="text-neutral-500"> · {item?.type}</span>
                </p>
                {item?.highlights && item.highlights.length > 0 && (
                  <ul className="mt-2 flex flex-col gap-1.5 list-disc list-inside">
                    {item.highlights.map((point, i) => (
                      <li
                        key={i}
                        className="text-sm sm:text-base text-neutral-400"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-col sm:items-end gap-1 shrink-0">
                <p className="text-sm sm:text-base lg:text-lg text-neutral-300">
                  {item?.exp}
                </p>
                {item?.location && (
                  <p className="text-sm sm:text-base text-neutral-500">
                    {item.location}
                  </p>
                )}
              </div>
            </div>
            <hr className="border-t-[rgba(255,255,255,0.15)]" />
          </HoverAnimContainer>
        </div>
      ))}
    </div>
  );
};

export default Certifications;