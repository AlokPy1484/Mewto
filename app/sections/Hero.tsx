"use client"
import DarkVeil from "@/components/DarkVeil";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { SpinningText } from "@/components/ui/spinning-text";


export default function HeroSection() {

  return (
    <div className=" w-screen h-screen bg-black">
      4  <DarkVeil
        hueShift={30}
        noiseIntensity={0}
        scanlineIntensity={0}
        speed={1.1}
        scanlineFrequency={0}
        warpAmount={0} />
      <div className="absolute top-20 flex flex-col justify-center gap-6 items-start z-10">
        <div className="flex justify-between items-end w-screen">
          <h1 className="relative text-[300px] h-[340px] text-white font-ninito font-medium bg-transparent backdrop-blur-sm rounded-md">Mewto</h1>
          <a className="text-white max-w-[300px] text-left mr-10 bg-transparent backdrop-blur-sm rounded-md">AI bot automates tasks,Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nulla, reiciendis!</a>
        </div>
        <div className="flex justify-start items-center gap-40 text-[20px] font-stretch-50% text-zinc-300 pl-6">
          <a className=" bg-transparent backdrop-blur-sm rounded-md">100+ Clients</a>
          <a className=" bg-transparent backdrop-blur-sm rounded-md">7 Contries</a>
          <a className=" bg-transparent backdrop-blur-sm rounded-md">30+ Active Projects</a>
        </div>
        <div className="flex justify-between items-end w-screen  text-white">
          <div className="pt-20 pl-6 max-w-[600px] ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum, blanditiis! Dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi </div>
          {/* <div className="flex flex-col justify-center items-center gap-8  pt-6">
                        <a className="max-w-[300px] text-2xl text-center">Trusted by 200k+ users around the globe</a>
                        <AvatarCircles numPeople={99} avatarUrls={avatars} />
                    </div> */}
          <div><SpinningText radius={8} className="mb-12 mr-30">learn more • earn more • grow more •</SpinningText></div>
        </div>
      </div>
    </div>
  )
}





const avatars = [
  {
    imageUrl: "https://avatars.githubusercontent.com/u/16860528",
    profileUrl: "https://github.com/dillionverma",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/20110627",
    profileUrl: "https://github.com/tomonarifeehan",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/106103625",
    profileUrl: "https://github.com/BankkRoll",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/59228569",
    profileUrl: "https://github.com/safethecode",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/59442788",
    profileUrl: "https://github.com/sanjay-mali",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/89768406",
    profileUrl: "https://github.com/itsarghyadas",
  },
]