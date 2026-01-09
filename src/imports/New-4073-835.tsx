import svgPaths from "./svg-x0unsvuxbq";
import imgImage from "figma:asset/d0e2b8ef136f7791fb68e019de41a9ece0f7e374.png";
import imgImage1 from "figma:asset/6b81c855d41ce3dd2ad1694dc525118baaa3820e.png";
import imgImage2 from "figma:asset/246a82622edda9e4669c754c940755386b770991.png";
import imgImage3 from "figma:asset/f50b12477e98456cea9d026c88fd7625afc51c18.png";
import imgImage4 from "figma:asset/9c5a9cec68a1c4cf7dfd2aad9d9297676d352323.png";
import imgImage5 from "figma:asset/2a19c16d29401b6af5f1ab75d9e93f3fce68e549.png";
import imgImage6 from "figma:asset/4b6d5039045584037f84c7fcd9246c4976cf1a14.png";
import imgImage7 from "figma:asset/891e4a1ee78b4cdc0127209370664ad101f88267.png";
import imgImage8 from "figma:asset/7fc2e4cad0b741df783fac22928a5a35e8a1e2df.png";
import imgImageWithFallback from "figma:asset/901956ce8e8c5cef718687e22874fbd33d542582.png";
import imgImageWithFallback1 from "figma:asset/9272e74c6474a90756caf1c613bc1d1153699f57.png";
import imgImageWithFallback2 from "figma:asset/0a31faa1253c2124ce47ab01c10a6e318c8e4a09.png";
import imgImageWithFallback3 from "figma:asset/f96982ea85fc941eda1eb207c1551a1887c3bb69.png";

function Icon() {
  return (
    <div className="absolute left-[46.98px] size-[16px] top-[6.19px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_4048_884)" id="Icon">
          <path d={svgPaths.pec88e00} id="Vector" stroke="var(--stroke-0, #A89176)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33331" />
          <path d={svgPaths.p2e16a080} id="Vector_2" stroke="var(--stroke-0, #A89176)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33331" />
        </g>
        <defs>
          <clipPath id="clip0_4048_884">
            <rect fill="white" height="15.9998" width="15.9998" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function PrimitiveButton() {
  return (
    <div className="absolute h-[28.375px] left-[4px] rounded-[16px] top-[4.5px] w-[167.554px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Icon />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[76.97px] not-italic text-[#a89176] text-[14px] text-nowrap top-[4.6px] tracking-[-0.1504px] whitespace-pre">Mecca</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[40.6px] size-[16px] top-[6.19px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_4048_880)" id="Icon">
          <path d={svgPaths.pec88e00} id="Vector" stroke="var(--stroke-0, #E8DCC8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33331" />
          <path d={svgPaths.p2e16a080} id="Vector_2" stroke="var(--stroke-0, #E8DCC8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33331" />
        </g>
        <defs>
          <clipPath id="clip0_4048_880">
            <rect fill="white" height="15.9998" width="15.9998" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function PrimitiveButton1() {
  return (
    <div className="absolute h-[28.375px] left-[171.55px] rounded-[16px] top-[4.5px] w-[167.554px]" data-name="Primitive.button" style={{ backgroundImage: "linear-gradient(rgb(90, 143, 95) 0%, rgb(61, 110, 65) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%)" }}>
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Icon1 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[70.58px] not-italic text-[#e8dcc8] text-[14px] text-nowrap top-[4.6px] tracking-[-0.1504px] whitespace-pre">Madinah</p>
    </div>
  );
}

function TabList() {
  return (
    <div className="bg-[#243a2e] h-[35.997px] relative rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 w-[343.103px]" data-name="Tab List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[35.997px] relative w-[343.103px]">
        <PrimitiveButton />
        <PrimitiveButton1 />
      </div>
    </div>
  );
}

function Container() {
  return <div className="absolute h-0 left-0 top-0 w-[340.299px]" data-name="Container" />;
}

function Container1() {
  return <div className="absolute left-[1.27935e_6px] size-0 top-[901536px]" data-name="Container" />;
}

function Image() {
  return (
    <div className="absolute left-[75px] size-[255.996px] top-[96px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Image1() {
  return (
    <div className="absolute left-[75px] size-[255.996px] top-[-160px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage1} />
    </div>
  );
}

function Image2() {
  return (
    <div className="absolute left-[-181px] size-[255.996px] top-[96px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage2} />
    </div>
  );
}

function Image3() {
  return (
    <div className="absolute left-[331px] size-[255.996px] top-[96px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage3} />
    </div>
  );
}

function Image4() {
  return (
    <div className="absolute left-[75px] size-[255.996px] top-[352px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage4} />
    </div>
  );
}

function Image5() {
  return (
    <div className="absolute left-[-181px] size-[255.996px] top-[-160px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage5} />
    </div>
  );
}

function Image6() {
  return (
    <div className="absolute left-[331px] size-[255.996px] top-[-160px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage6} />
    </div>
  );
}

function Image7() {
  return (
    <div className="absolute left-[-181px] size-[255.996px] top-[352px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage7} />
    </div>
  );
}

function Image8() {
  return (
    <div className="absolute left-[331px] size-[255.996px] top-[352px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage8} />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute left-0 size-0 top-0" data-name="Container">
      <Image />
      <Image1 />
      <Image2 />
      <Image3 />
      <Image4 />
      <Image5 />
      <Image6 />
      <Image7 />
      <Image8 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_4048_864)" id="Icon">
          <path d={svgPaths.p34b8ee00} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeWidth="1.66641" />
          <path d={svgPaths.pd7a3b80} fill="var(--fill-0, white)" id="Vector_2" stroke="var(--stroke-0, white)" strokeWidth="1.66641" />
        </g>
        <defs>
          <clipPath id="clip0_4048_864">
            <rect fill="white" height="19.997" width="19.997" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute bg-[#7fb8c9] box-border content-stretch flex items-center justify-center left-[201.01px] pl-[2.804px] pr-[2.814px] py-[2.804px] rounded-[17.998px] size-[35.997px] top-[96.01px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[2.804px] border-solid border-white inset-0 pointer-events-none rounded-[17.998px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.3)]" />
      <Icon2 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_4048_864)" id="Icon">
          <path d={svgPaths.p34b8ee00} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeWidth="1.66641" />
          <path d={svgPaths.pd7a3b80} fill="var(--fill-0, white)" id="Vector_2" stroke="var(--stroke-0, white)" strokeWidth="1.66641" />
        </g>
        <defs>
          <clipPath id="clip0_4048_864">
            <rect fill="white" height="19.997" width="19.997" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-[#5a8f5f] box-border content-stretch flex items-center justify-center left-[152.01px] pl-[2.804px] pr-[2.814px] py-[2.804px] rounded-[17.998px] size-[35.997px] top-[206.01px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[2.804px] border-solid border-white inset-0 pointer-events-none rounded-[17.998px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.3)]" />
      <Icon3 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_4048_864)" id="Icon">
          <path d={svgPaths.p34b8ee00} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeWidth="1.66641" />
          <path d={svgPaths.pd7a3b80} fill="var(--fill-0, white)" id="Vector_2" stroke="var(--stroke-0, white)" strokeWidth="1.66641" />
        </g>
        <defs>
          <clipPath id="clip0_4048_864">
            <rect fill="white" height="19.997" width="19.997" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[#7fb8c9] box-border content-stretch flex items-center justify-center left-[189.01px] pl-[2.804px] pr-[2.814px] py-[2.804px] size-[35.997px] top-[381.01px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[2.804px] border-solid border-white inset-0 pointer-events-none shadow-[0px_4px_12px_0px_rgba(0,0,0,0.3)]" />
      <Icon4 />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute left-0 size-0 top-0" data-name="Container">
      <Container3 />
      <Container4 />
      <Container5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute left-[-25px] size-0 top-[-32px]" data-name="Container">
      <Container1 />
      <Container2 />
      <Container6 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="absolute h-[7.994px] left-0 top-[3.92px] w-[11.992px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 8">
        <g clipPath="url(#clip0_4048_827)" id="Icon">
          <path d="M0 0H11.9916V3.99721H0V0Z" fill="var(--fill-0, #4C7BE1)" id="Vector" />
          <path d={svgPaths.p24659af0} fill="var(--fill-0, #FFD500)" id="Vector_2" />
          <path d={svgPaths.p3f39900} fill="var(--fill-0, #E0BC00)" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_4048_827">
            <rect fill="white" height="7.99441" width="11.9916" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute h-[14.718px] left-[4.99px] top-[0.7px] w-[53.957px]" data-name="Link">
      <Icon5 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.8px] left-[11.99px] not-italic text-[#0078a8] text-[12px] text-nowrap top-[-1px] whitespace-pre">Leaflet</p>
    </div>
  );
}

function Text() {
  return (
    <div className="absolute content-stretch flex h-[14.718px] items-start left-[62.33px] top-[0.7px] w-[3.11px]" data-name="Text">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16.8px] not-italic relative shrink-0 text-[#333333] text-[12px] text-nowrap whitespace-pre">|</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.8)] h-[16.799px] left-[3.36px] top-[430.4px] w-[336.937px]" data-name="Container">
      <Link />
      <Text />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.8px] left-[65.44px] not-italic text-[#333333] text-[12px] text-nowrap top-[-0.3px] whitespace-pre">© Stadia Maps © OpenStreetMap contributors</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bg-[#dddddd] h-[447.194px] left-[1.4px] overflow-clip top-[1.4px] w-[340.299px]" data-name="Container">
      <Container />
      <Container7 />
      <Container8 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p13e51500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d={svgPaths.p3e113980} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d="M9.16528 6.66566V11.6649" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d="M6.66566 9.16528H11.6649" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#243a2e] relative rounded-[28px] shrink-0 size-[39.994px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(212,175,55,0.2)] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center p-[0.701px] relative size-[39.994px]">
        <Icon6 />
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p13e51500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d={svgPaths.p3e113980} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d="M6.66566 9.16528H11.6649" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#243a2e] relative rounded-[28px] shrink-0 size-[39.994px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(212,175,55,0.2)] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center p-[0.701px] relative size-[39.994px]">
        <Icon7 />
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_4048_850)" id="Icon">
          <path d="M1.66641 9.99849H4.16604" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d="M15.8309 9.99849H18.3306" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d="M9.99849 1.66641V4.16604" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d="M9.99849 15.8309V18.3306" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d={svgPaths.p302d1c00} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
        </g>
        <defs>
          <clipPath id="clip0_4048_850">
            <rect fill="white" height="19.997" width="19.997" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#243a2e] relative rounded-[28px] shrink-0 size-[39.994px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(212,175,55,0.2)] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center p-[0.701px] relative size-[39.994px]">
        <Icon8 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.994px] h-[135.971px] items-start left-[285.71px] top-[17.4px] w-[39.994px]" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_4048_888)" id="Icon">
          <path d={svgPaths.pe8ae880} id="Vector" stroke="var(--stroke-0, #D4AF37)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33331" />
        </g>
        <defs>
          <clipPath id="clip0_4048_888">
            <rect fill="white" height="15.9998" width="15.9998" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="basis-0 grow h-[16px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[16px] relative w-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[-0.08px] not-italic text-[#e8dcc8] text-[12px] top-[0.44px] w-[69px]">3 Locations</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[7.994px] h-[16px] items-center relative shrink-0 w-[92px]" data-name="Container">
      <Icon9 />
      <Text1 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-[#243a2e] box-border content-stretch flex flex-col h-[33.39px] items-start left-[17.4px] pb-[0.701px] pt-[8.695px] px-[12.692px] rounded-[28px] top-[399.21px] w-[114.933px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(212,175,55,0.2)] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <Container11 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[13.996px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_4048_846)" id="Icon">
          <path d={svgPaths.p33d2f500} id="Vector" stroke="var(--stroke-0, #D4AF37)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16631" />
          <path d={svgPaths.p48aeeb0} id="Vector_2" stroke="var(--stroke-0, #D4AF37)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16631" />
        </g>
        <defs>
          <clipPath id="clip0_4048_846">
            <rect fill="white" height="13.9957" width="13.9957" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[16px] relative shrink-0 w-[62.926px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-[62.926px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#e8dcc8] text-[12px] text-nowrap whitespace-pre">Categories</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex gap-[5.99px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon10 />
      <Text2 />
    </div>
  );
}

function Container14() {
  return (
    <div className="bg-[#5a8f5f] relative rounded-[2.35176e+07px] shrink-0 size-[11.992px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#1a2838] border-[1.402px] border-solid inset-0 pointer-events-none rounded-[2.35176e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[11.992px]" />
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[13.328px] relative shrink-0 w-[40.914px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[13.328px] overflow-clip relative rounded-[inherit] w-[40.914px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.333px] left-0 not-italic text-[#a89176] text-[10px] text-nowrap top-[0.7px] tracking-[0.1172px] whitespace-pre">Madinah</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[7.994px] h-[13.328px] items-center relative shrink-0 w-full" data-name="Container">
      <Container14 />
      <Text3 />
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-[#7fb8c9] relative rounded-[2.35176e+07px] shrink-0 size-[11.992px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#1a2838] border-[1.402px] border-solid inset-0 pointer-events-none rounded-[2.35176e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[11.992px]" />
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[13.328px] relative shrink-0 w-[89.45px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[13.328px] overflow-clip relative rounded-[inherit] w-[89.45px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.333px] left-0 not-italic text-[#a89176] text-[10px] text-nowrap top-[0.7px] tracking-[0.1172px] whitespace-pre">Madinah Historical</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[7.994px] h-[13.328px] items-center relative shrink-0 w-full" data-name="Container">
      <Container16 />
      <Text4 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col gap-[5.99px] h-[32.646px] items-start relative shrink-0 w-full" data-name="Container">
      <Container15 />
      <Container17 />
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute bg-[#243a2e] h-[82.025px] left-[190.88px] rounded-[28px] top-[350.57px] w-[134.821px]" data-name="Container">
      <div className="box-border content-stretch flex flex-col gap-[7.994px] h-[82.025px] items-start overflow-clip pb-[0.701px] pt-[12.692px] px-[12.692px] relative rounded-[inherit] w-[134.821px]">
        <Container13 />
        <Container18 />
      </div>
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(212,175,55,0.2)] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function LeafletMap() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[449.998px] relative rounded-[24px] shrink-0 w-full" data-name="LeafletMap">
      <div className="h-[449.998px] overflow-clip relative rounded-[inherit] w-full">
        <Container9 />
        <Container10 />
        <Container12 />
        <Container19 />
      </div>
      <div aria-hidden="true" className="absolute border-[1.402px] border-[rgba(212,175,55,0.2)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function ImageWithFallback() {
  return (
    <div className="absolute h-[287.996px] left-0 top-0 w-[343.103px]" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageWithFallback} />
    </div>
  );
}

function Container20() {
  return <div className="absolute bg-gradient-to-b from-[#5a8f5f] h-[287.996px] left-0 opacity-70 to-[#3d6e41] top-0 w-[343.103px]" data-name="Container" />;
}

function Container21() {
  return <div className="absolute bg-gradient-to-t from-[rgba(0,0,0,0.6)] h-[287.996px] left-0 to-[rgba(0,0,0,0)] top-0 via-50% via-[rgba(0,0,0,0.2)] w-[343.103px]" data-name="Container" />;
}

function Badge() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] h-[21.388px] relative rounded-[22px] shrink-0 w-[57.877px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[21.388px] items-center justify-center overflow-clip px-[8.701px] py-[2.701px] relative rounded-[inherit] w-[57.877px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">Sacred</p>
      </div>
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[22px]" />
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[11.992px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_4048_877)" id="Icon">
          <path d={svgPaths.p3519db00} fill="var(--fill-0, #FFD700)" id="Vector" stroke="var(--stroke-0, #FFD700)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999301" />
        </g>
        <defs>
          <clipPath id="clip0_4048_877">
            <rect fill="white" height="11.9916" width="11.9916" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[16px] relative shrink-0 w-[17.664px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-[17.664px]">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">5.0</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] h-[23.994px] relative rounded-[2.35176e+07px] shrink-0 w-[49.642px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[3.997px] h-[23.994px] items-center pl-[7.994px] pr-0 py-0 relative w-[49.642px]">
        <Icon11 />
        <Text5 />
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[23.994px] relative shrink-0 w-[295.114px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[23.994px] items-start justify-between relative w-[295.114px]">
        <Badge />
        <Container22 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[23.994px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-nowrap text-white top-[-0.9px] tracking-[-0.3125px] whitespace-pre">Masjid Nabawi</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex h-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Inter:Regular','Noto_Sans_Arabic:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.8)]" dir="auto">{`The Prophet's Mosque ﷺ`}</p>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[71.972px] relative shrink-0 w-[295.114px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.997px] h-[71.972px] items-start relative w-[295.114px]">
        <Heading1 />
        <Paragraph />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute box-border content-stretch flex flex-col h-[287.996px] items-start justify-between left-0 pb-0 pl-[23.994px] pr-0 pt-[23.994px] top-0 w-[343.103px]" data-name="Container">
      <Container23 />
      <Container24 />
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[287.996px] left-0 overflow-clip rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-0 w-[343.103px]" data-name="Button">
      <ImageWithFallback />
      <Container20 />
      <Container21 />
      <Container25 />
    </div>
  );
}

function ImageWithFallback1() {
  return (
    <div className="absolute h-[223.997px] left-0 top-0 w-[163.546px]" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageWithFallback1} />
    </div>
  );
}

function Container26() {
  return <div className="absolute bg-gradient-to-b from-[#6fb98f] h-[223.997px] left-0 opacity-70 to-[#5a9f7f] top-0 w-[163.546px]" data-name="Container" />;
}

function Container27() {
  return <div className="absolute bg-gradient-to-t from-[rgba(0,0,0,0.6)] h-[223.997px] left-0 to-[rgba(0,0,0,0)] top-0 via-50% via-[rgba(0,0,0,0.2)] w-[163.546px]" data-name="Container" />;
}

function Badge1() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] h-[21.388px] relative rounded-[22px] shrink-0 w-[57.877px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[21.388px] items-center justify-center overflow-clip px-[8.701px] py-[2.701px] relative rounded-[inherit] w-[57.877px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">Sacred</p>
      </div>
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[22px]" />
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[11.992px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_4048_857)" id="Icon">
          <path d={svgPaths.p31e65e80} fill="var(--fill-0, #FFD700)" id="Vector" stroke="var(--stroke-0, #FFD700)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999301" />
        </g>
        <defs>
          <clipPath id="clip0_4048_857">
            <rect fill="white" height="11.9916" width="11.9916" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[16px] relative shrink-0 w-[17.664px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-[17.664px]">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">5.0</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] h-[23.994px] relative rounded-[2.35176e+07px] shrink-0 w-[49.642px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[3.997px] h-[23.994px] items-center pl-[7.994px] pr-0 py-0 relative w-[49.642px]">
        <Icon12 />
        <Text6 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[23.994px] relative shrink-0 w-[115.558px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[23.994px] items-start justify-between relative w-[115.558px]">
        <Badge1 />
        <Container28 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[23.994px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-nowrap text-white top-[-0.9px] tracking-[-0.3125px] whitespace-pre">Ar-Rawdah</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[32px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.8)] top-0 w-[106px]" dir="auto">
        Paradise Garden of the Earth
      </p>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[87.971px] relative shrink-0 w-[115.558px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.997px] h-[87.971px] items-start relative w-[115.558px]">
        <Heading2 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute box-border content-stretch flex flex-col h-[223.997px] items-start justify-between left-0 pb-0 pl-[23.994px] pr-0 pt-[23.994px] top-0 w-[163.546px]" data-name="Container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[223.997px] left-0 overflow-clip rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[304px] w-[163.546px]" data-name="Button">
      <ImageWithFallback1 />
      <Container26 />
      <Container27 />
      <Container31 />
    </div>
  );
}

function ImageWithFallback2() {
  return (
    <div className="absolute h-[223.997px] left-0 top-0 w-[163.557px]" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageWithFallback2} />
    </div>
  );
}

function Container32() {
  return <div className="absolute bg-gradient-to-b from-[#7fb8c9] h-[223.997px] left-0 opacity-70 to-[#5f98a9] top-0 w-[163.557px]" data-name="Container" />;
}

function Container33() {
  return <div className="absolute bg-gradient-to-t from-[rgba(0,0,0,0.6)] h-[223.997px] left-0 to-[rgba(0,0,0,0)] top-0 via-50% via-[rgba(0,0,0,0.2)] w-[163.557px]" data-name="Container" />;
}

function Badge2() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] h-[21.388px] relative rounded-[22px] shrink-0 w-[57.877px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[21.388px] items-center justify-center overflow-clip px-[8.701px] py-[2.701px] relative rounded-[inherit] w-[57.877px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">Sacred</p>
      </div>
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[22px]" />
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[11.992px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_4048_857)" id="Icon">
          <path d={svgPaths.p31e65e80} fill="var(--fill-0, #FFD700)" id="Vector" stroke="var(--stroke-0, #FFD700)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999301" />
        </g>
        <defs>
          <clipPath id="clip0_4048_857">
            <rect fill="white" height="11.9916" width="11.9916" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[16px] relative shrink-0 w-[17.664px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-[17.664px]">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">5.0</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] h-[23.994px] relative rounded-[2.35176e+07px] shrink-0 w-[49.642px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[3.997px] h-[23.994px] items-center pl-[7.994px] pr-0 py-0 relative w-[49.642px]">
        <Icon13 />
        <Text7 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[23.994px] relative shrink-0 w-[115.569px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[23.994px] items-start justify-between relative w-[115.569px]">
        <Badge2 />
        <Container34 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[23.994px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-nowrap text-white top-[-0.9px] tracking-[-0.3125px] whitespace-pre">Masjid Quba</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[32px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.8)] top-0 w-[96px]">The first mosque built in Islam</p>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[87.971px] relative shrink-0 w-[115.569px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.997px] h-[87.971px] items-start relative w-[115.569px]">
        <Heading3 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute box-border content-stretch flex flex-col h-[223.997px] items-start justify-between left-0 pb-0 pl-[23.994px] pr-0 pt-[23.994px] top-0 w-[163.557px]" data-name="Container">
      <Container35 />
      <Container36 />
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[223.997px] left-[179.55px] overflow-clip rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[304px] w-[163.557px]" data-name="Button">
      <ImageWithFallback2 />
      <Container32 />
      <Container33 />
      <Container37 />
    </div>
  );
}

function ImageWithFallback3() {
  return (
    <div className="absolute h-[223.997px] left-0 top-0 w-[163.546px]" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageWithFallback3} />
    </div>
  );
}

function Container38() {
  return <div className="absolute bg-gradient-to-b from-[#9b8b7e] h-[223.997px] left-0 opacity-70 to-[#7f6f62] top-0 w-[163.546px]" data-name="Container" />;
}

function Container39() {
  return <div className="absolute bg-gradient-to-t from-[rgba(0,0,0,0.6)] h-[223.997px] left-0 to-[rgba(0,0,0,0)] top-0 via-50% via-[rgba(0,0,0,0.2)] w-[163.546px]" data-name="Container" />;
}

function Badge3() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] h-[21.388px] relative rounded-[22px] shrink-0 w-[57.877px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[21.388px] items-center justify-center overflow-clip px-[8.701px] py-[2.701px] relative rounded-[inherit] w-[57.877px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">Sacred</p>
      </div>
      <div aria-hidden="true" className="absolute border-[0.701px] border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[22px]" />
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[11.992px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_4048_857)" id="Icon">
          <path d={svgPaths.p31e65e80} fill="var(--fill-0, #FFD700)" id="Vector" stroke="var(--stroke-0, #FFD700)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999301" />
        </g>
        <defs>
          <clipPath id="clip0_4048_857">
            <rect fill="white" height="11.9916" width="11.9916" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[16px] relative shrink-0 w-[17.664px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-[17.664px]">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">5.0</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] h-[23.994px] relative rounded-[2.35176e+07px] shrink-0 w-[49.642px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[3.997px] h-[23.994px] items-center pl-[7.994px] pr-0 py-0 relative w-[49.642px]">
        <Icon14 />
        <Text8 />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[23.994px] relative shrink-0 w-[115.558px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[23.994px] items-start justify-between relative w-[115.558px]">
        <Badge3 />
        <Container40 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[23.994px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-nowrap text-white top-[-0.9px] tracking-[-0.3125px] whitespace-pre">Jannat al-Baqi</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[32px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.8)] top-0 w-[115px]" dir="auto">
        The graves of the people
      </p>
    </div>
  );
}

function Container42() {
  return (
    <div className="h-[87.971px] relative shrink-0 w-[115.558px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.997px] h-[87.971px] items-start relative w-[115.558px]">
        <Heading4 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute box-border content-stretch flex flex-col h-[223.997px] items-start justify-between left-0 pb-0 pl-[23.994px] pr-0 pt-[23.994px] top-0 w-[163.546px]" data-name="Container">
      <Container41 />
      <Container42 />
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[223.997px] left-0 overflow-clip rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[543.99px] w-[163.546px]" data-name="Button">
      <ImageWithFallback3 />
      <Container38 />
      <Container39 />
      <Container43 />
    </div>
  );
}

function JourneyMap() {
  return (
    <div className="h-[767.989px] relative shrink-0 w-full" data-name="JourneyMap">
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
    </div>
  );
}

function TabPanel() {
  return (
    <div className="h-[2563px] relative shrink-0 w-[343px]" data-name="Tab Panel">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[32px] h-[2563px] items-start relative w-[343px]">
        <LeafletMap />
        <JourneyMap />
      </div>
    </div>
  );
}

function PrimitiveDiv() {
  return (
    <div className="content-stretch flex flex-col gap-[31.989px] h-[1557px] items-start relative shrink-0 w-full" data-name="Primitive.div">
      <TabList />
      <TabPanel />
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[27.991px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="Icon">
          <path d={svgPaths.p19f58b80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
        </g>
      </svg>
    </div>
  );
}

function Container44() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] relative rounded-[16px] shrink-0 size-[55.994px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center pl-0 pr-[0.011px] py-0 relative size-[55.994px]">
        <Icon15 />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[23.994px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-nowrap text-white top-[-0.9px] tracking-[-0.3125px] whitespace-pre">Ask AI Buddy</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[39.972px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[14px] text-[rgba(255,255,255,0.8)] top-[0.4px] tracking-[-0.1504px] w-[175px]">{`Get answers from Qur'an & Hadith`}</p>
    </div>
  );
}

function Container45() {
  return (
    <div className="basis-0 grow h-[67.963px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.997px] h-[67.963px] items-start relative w-full">
        <Heading5 />
        <Paragraph4 />
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[23.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p1aa7e380} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.99952" />
          <path d="M19.9952 1.99952V5.99952" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.99952" />
          <path d="M21.9956 3.99903H17.9956" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.99952" />
          <path d={svgPaths.p12416600} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.99952" />
        </g>
      </svg>
    </div>
  );
}

function JourneyMap1() {
  return (
    <div className="h-[67.963px] relative shrink-0 w-[295.114px]" data-name="JourneyMap">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[16px] h-[67.963px] items-center relative w-[295.114px]">
        <Container44 />
        <Container45 />
        <Icon16 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-gradient-to-b from-[#d4af37] h-[115.952px] relative rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 to-[#c19a6b] w-full" data-name="Card">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[115.952px] items-start pb-0 pl-[23.994px] pr-0 pt-[23.994px] relative w-full">
          <JourneyMap1 />
        </div>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="h-[1859px] relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[23.994px] h-[1859px] items-start pb-0 pt-[32px] px-[23.994px] relative w-full">
          <PrimitiveDiv />
          <Card />
        </div>
      </div>
    </div>
  );
}

function JourneyMap2() {
  return (
    <div className="absolute box-border content-stretch flex flex-col h-[1919px] items-start left-0 pb-0 pt-[80.678px] px-0 top-0 w-[391px]" data-name="JourneyMap" style={{ backgroundImage: "linear-gradient(rgb(46, 60, 70) 0%, rgb(26, 20, 16) 100%), linear-gradient(90deg, rgb(26, 40, 56) 0%, rgb(26, 40, 56) 100%)" }}>
      <Container46 />
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p38e1d80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[28px] shrink-0 size-[39.994px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[39.994px]">
        <Icon17 />
      </div>
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_4048_860)" id="Icon">
          <path d={svgPaths.pbb62e00} id="Vector" stroke="var(--stroke-0, #D4AF37)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d={svgPaths.p3d9df780} id="Vector_2" stroke="var(--stroke-0, #D4AF37)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
        </g>
        <defs>
          <clipPath id="clip0_4048_860">
            <rect fill="white" height="19.997" width="19.997" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[27.991px] relative shrink-0 w-[114.046px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[27.991px] relative w-[114.046px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[28px] left-0 not-italic text-[#e8dcc8] text-[20px] text-nowrap top-[-0.6px] tracking-[-0.4492px] whitespace-pre">Journey Map</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex gap-[7.994px] h-[27.991px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon18 />
      <Heading />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[19.986px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#a89176] text-[14px] text-nowrap top-[0.4px] tracking-[-0.1504px] whitespace-pre">Discover sacred destinations</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[47.977px] relative shrink-0 w-[186.281px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[47.977px] items-start relative w-[186.281px]">
        <Container47 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function JourneyMap3() {
  return (
    <div className="absolute bg-[#2c2949] box-border content-stretch flex gap-[16px] h-[79.977px] items-center left-0 pb-[0.701px] pl-[23.994px] pr-0 pt-0 top-0 w-[391.091px]" data-name="JourneyMap">
      <div aria-hidden="true" className="absolute border-[0px_0px_0.701px] border-black border-solid inset-0 pointer-events-none" />
      <Button7 />
      <Container48 />
    </div>
  );
}

export default function New() {
  return (
    <div className="bg-[#1a2838] relative size-full" data-name="new">
      <JourneyMap2 />
      <JourneyMap3 />
    </div>
  );
}